from django.contrib import admin
from .models import Users, Category, Food

# Register your models here.

class UsersAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'mobile', 'reg_date')

admin.site.register(Users, UsersAdmin)

class CategoryAdmin(admin.ModelAdmin):
    list_display = ('category_name', 'creation_date')

admin.site.register(Category, CategoryAdmin)

class FoodAdmin(admin.ModelAdmin):
    list_display = ('item_name', 'item_price', 'item_description', 'image', 'item_quantity', 'is_available', 'category')

admin.site.register(Food, FoodAdmin)
