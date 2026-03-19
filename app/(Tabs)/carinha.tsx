import { View, Text } from "react-native";
import styles from "../css/homeStyle";

export default function Carinha() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>carinha</Text>
      <Text style={styles.texto}>Essa é a segunda aba.</Text>
    </View>
  );
}