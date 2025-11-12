import React, { useContext } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { UserContext } from '../context/UserContext';
import { useProducts } from '../hooks/useProducts';
import { globalStyles } from '../styles/global';
import { Ionicons, Feather, MaterialIcons, FontAwesome } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  // CONCEPT: Using useContext to access global state
  const { user, cartCount, addToCart } = useContext(UserContext);
  const { products, loading } = useProducts();

  // Simple banner image
  const bannerImage = "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";

  // CONCEPT: ProductList component with add to cart functionality
  const ProductList = ({ title, data }) => (
    <View style={{ marginBottom: 30 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
        <Text style={globalStyles.categoryTitle}>{title}</Text>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: '#8b324d', marginRight: 5, fontWeight: '500' }}>See More</Text>
          <Ionicons name="chevron-forward" size={20} color="#8b324d" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={[globalStyles.card, { alignItems: 'center' }]}>
            <Image 
              source={{ uri: item.image }} 
              style={{ 
                width: 120, 
                height: 120, 
                borderRadius: 15,
                marginBottom: 10,
                backgroundColor: '#f8e8ed'
              }}
              resizeMode="cover"
            />
            <Text style={{ fontWeight: 'bold', color: '#8b324d', textAlign: 'center', fontSize: 14 }}>
              {item.name}
            </Text>
            <Text style={{ color: '#666', textAlign: 'center', fontSize: 12, marginTop: 5 }}>
              {item.price}
            </Text>
            
            {/* CONCEPT: Add to cart button that updates global state */}
            <TouchableOpacity 
              style={{
                position: 'absolute',
                bottom: 10,
                right: 10,
                backgroundColor: '#8b324d',
                borderRadius: 15,
                padding: 5,
                width: 30,
                height: 30,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 3,
                elevation: 3,
              }}
              onPress={addToCart}
            >
              <Feather name="plus" size={16} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  return (
    <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Cart Counter */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 3,
        paddingHorizontal: 4
      }}>
        <TouchableOpacity style={{
          padding: 8,
          borderRadius: 20,
          backgroundColor: '#f8e8ed'
        }}>
          <Ionicons name="menu" size={24} color="#8b324d" />
        </TouchableOpacity>
        
        <View style={{ alignItems: 'center', flex: 1, marginHorizontal: 10 }}>
          <Text style={globalStyles.title}>Sweet Delights</Text>
          {/* CONCEPT: Global cart counter display */}
          {cartCount > 0 && (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#f8e8ed',
              paddingHorizontal: 15,
              paddingVertical: 6,
              borderRadius: 20,
              marginTop: 5
            }}>
              <Feather name="shopping-cart" size={14} color="#8b324d" style={{ marginRight: 6 }} />
              <Text style={{
                fontSize: 14,
                color: '#8b324d',
                fontWeight: '600',
              }}>
                Global Items in Cart: {cartCount}
              </Text>
            </View>
          )}
        </View>
        
        <TouchableOpacity style={{
          padding: 8,
          borderRadius: 20,
          backgroundColor: '#f8e8ed',
          position: 'relative'
        }}>
          <Feather name="shopping-bag" size={24} color="#8b324d" />
          {cartCount > 0 && (
            <View style={{
              position: 'absolute',
              top: -5,
              right: -5,
              backgroundColor: '#ff4757',
              borderRadius: 10,
              width: 18,
              height: 18,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>
                {cartCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      
      {/* Search Bar */}
      <View style={[globalStyles.searchBar, { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 15,
        paddingHorizontal: 15
      }]}>
        <Feather name="search" size={20} color="#666" style={{ marginRight: 10 }} />
        <TextInput
          placeholder="Search cakes, cupcakes..."
          style={{ fontSize: 16, flex: 1 }}
          placeholderTextColor="#999"
        />
      </View>

      {/* Banner */}
      <View style={{ marginBottom: 25, alignItems: 'center' }}>
        <Image 
          source={{ uri: bannerImage }}
          style={{
            width: '100%',
            height: 150,
            borderRadius: 15,
          }}
          resizeMode="cover"
        />
        <View style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          backgroundColor: 'rgba(139, 50, 77, 0.3)',
          borderRadius: 15,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <Text style={{ 
            color: 'white', 
            fontSize: 24, 
            fontWeight: 'bold',
            textShadowColor: 'rgba(0,0,0,0.8)',
            textShadowOffset: { width: 2, height: 2 },
            textShadowRadius: 10
          }}>
            Fresh Baked Daily
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Ionicons name="star" size={16} color="#FFD700" />
            <Ionicons name="star" size={16} color="#FFD700" />
            <Ionicons name="star" size={16} color="#FFD700" />
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={{ color: 'white', marginLeft: 5, fontWeight: '600' }}>5.0</Text>
          </View>
        </View>
      </View>

      {/* Loading or Products */}
      {loading ? (
        <View style={{ alignItems: 'center', padding: 40 }}>
          <Feather name="loader" size={30} color="#8b324d" />
          <Text style={{ marginTop: 10, color: '#8b324d' }}>Loading delicious treats...</Text>
        </View>
      ) : (
        <>
          <ProductList title="Cakes" data={products.cakes} />
          <ProductList title="Cupcakes" data={products.cupcakes} />
        </>
      )}

      {/* Clear Cart Button - Corrected version */}
      {(() => {
        const { resetCart } = useContext(UserContext);
        return cartCount > 0 && (
          <TouchableOpacity 
            style={{
              backgroundColor: '#8b324d',
              padding: 15,
              borderRadius: 25,
              marginTop: 20,
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 3,
              elevation: 3,
            }}
            onPress={resetCart}
          >
            <Feather name="trash-2" size={18} color="white" style={{ marginRight: 8 }} />
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>
              Clear Cart ({cartCount} items)
            </Text>
          </TouchableOpacity>
        );
      })()}

      {/* Footer with Social Media Icons */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-around', 
        marginTop: 30, 
        paddingTop: 25,
        paddingBottom: 10,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0'
      }}>
        <TouchableOpacity style={{
          padding: 12,
          borderRadius: 25,
          backgroundColor: '#f8e8ed'
        }}>
          <Feather name="instagram" size={24} color="#8b324d" />
        </TouchableOpacity>
        <TouchableOpacity style={{
          padding: 12,
          borderRadius: 25,
          backgroundColor: '#f8e8ed'
        }}>
          <Feather name="facebook" size={24} color="#8b324d" />
        </TouchableOpacity>
        <TouchableOpacity style={{
          padding: 12,
          borderRadius: 25,
          backgroundColor: '#f8e8ed'
        }}>
          <Feather name="twitter" size={24} color="#8b324d" />
        </TouchableOpacity>
        <TouchableOpacity style={{
          padding: 12,
          borderRadius: 25,
          backgroundColor: '#f8e8ed'
        }}>
          <Feather name="mail" size={24} color="#8b324d" />
        </TouchableOpacity>
        <TouchableOpacity style={{
          padding: 12,
          borderRadius: 25,
          backgroundColor: '#f8e8ed'
        }}>
          <Feather name="heart" size={24} color="#8b324d" />
        </TouchableOpacity>
      </View>

      {/* Footer Text */}
      <View style={{ alignItems: 'center', marginTop: 15, marginBottom: 20 }}>
        <Text style={{ color: '#999', fontSize: 12 }}>
          Made with <Feather name="heart" size={12} color="#ff4757" /> by Sweet Delights
        </Text>
        <Text style={{ color: '#ccc', fontSize: 10, marginTop: 5 }}>
          © 2024 Sweet Delights Bakery
        </Text>
      </View>
    </ScrollView>
  );
}