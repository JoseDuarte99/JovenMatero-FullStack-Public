from rest_framework import serializers
from ..models import Category, Tag, Post, Comment, PostImage


# Category Serializer --------------------------------------

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


# Tag Serializer --------------------------------------

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name']


# PostImages Serializer  --------------------------------------

class PostImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = PostImage
        fields = ['id', 'image']

    def get_image(self, obj):
        if obj.image:
            return obj.image.url 
        return None


# Post Serializer  --------------------------------------

class PostSerializer(serializers.ModelSerializer):
    images = PostImageSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True
    )
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(
        queryset=Tag.objects.all(), many=True, source='tags', write_only=True
    )
    author = serializers.StringRelatedField(read_only=True)
    comments = serializers.PrimaryKeyRelatedField(many=True, read_only=True)

    image = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'subtitle', 'date', 'text', 'active',
            'category', 'category_id',
            'author',
            'image', 'images',
            'published',
            'tags', 'tag_ids',
            'comments',
        ]

    def get_image(self, obj):
        if obj.image:
            return obj.image.url 
        return None

    def validate_title(self, value):
        if Post.objects.filter(title=value).exists():
            raise serializers.ValidationError("Ya existe un post con este título.")
        return value


# Comment Serializer --------------------------------------

class CommentSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    post = serializers.PrimaryKeyRelatedField(queryset=Post.objects.all())

    class Meta:
        model = Comment
        fields = ['id', 'post', 'user', 'text', 'date']
