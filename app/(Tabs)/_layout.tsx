import { AntDesign, Fontisto, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle: {
        backgroundColor: "#ac8ea2",
        height:100,
      },
      tabBarLabelStyle:{
        fontSize:12,
        fontWeight:'bold',
      },
  
        headerShown: true,
        tabBarActiveTintColor: '#000000', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#000000', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Seja Bem-Vindo ao meu app!",
            tabBarIcon: ({ color }) => <AntDesign name="heart" size={24} color={color} />,
            tabBarBadge:10,
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <MaterialCommunityIcons name="face-woman-profile" size={24} color={color} />
        }}
      />
      <Tabs.Screen
        name="carinha"
        options={{ 
            title: "carinha", 
            tabBarIcon: ({ color }) => <Fontisto name="slightly-smile" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}