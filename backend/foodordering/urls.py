from django.urls import path
from  .views import *
urlpatterns = [
    path('admin-login', admin_login_api),
    path('add-category/', add_category),
    path('categories/', list_category),
    path('add-food-item/', add_food_item),
    path('food-item/', list_food_item),
]
