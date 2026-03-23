from django.shortcuts import render
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from .models import *
from .serializers import *
from rest_framework.parsers import MultiPartParser, FormParser
from .serializers import FoodSerializer

@api_view(['POST'])
def admin_login_api(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    if user is not None and user.is_staff:
        return Response({'message': 'Login successful', 'username': user.username}, status=200)
    else:
        return Response({'message': 'Invalid credentials'}, status=401)

@api_view(['POST'])
def add_category(request):
    category_name = request.data.get('category_name')
    category = Category.objects.create(category_name=category_name)
    return Response({'message': 'Category added successfully', 'category': category.category_name}, status=201)


@api_view(['GET'])
def list_category(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def add_food_item(request):
    serializer = FoodSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message" : "Food items has been added"}, status=201)
    # return Response({"message" : "Something went wrong"}, status=400)
    return Response(serializer.errors, status=400)


@api_view(['GET'])
def list_food_item(request):
    foods = Food.objects.all()
    serializer = FoodSerializer(foods, many=True)
    return Response(serializer.data)

