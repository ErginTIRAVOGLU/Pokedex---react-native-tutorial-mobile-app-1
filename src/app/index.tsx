import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
  };
}

export const gradientsByType: Record<string, string[]> = {
  normal: ["#A8A77A", "#C6C6A7"],
  fire: ["#EE8130", "#F5AC78"],
  water: ["#6390F0", "#9DB7F5"],
  electric: ["#F7D02C", "#FAE078"],
  grass: ["#7AC74C", "#A7DB8D"],
  ice: ["#96D9D6", "#D4F1F9"],
  fighting: ["#C22E28", "#D67873"],
  poison: ["#A33EA1", "#C183C1"],
  ground: ["#E2BF65", "#F3DFA2"],
  flying: ["#A98FF3", "#C6B7F5"],
  psychic: ["#F95587", "#FA92B2"],
  bug: ["#A6B91A", "#C6D16E"],
  rock: ["#B6A136", "#D1C17D"],
  ghost: ["#735797", "#A292BC"],
  dragon: ["#6F35FC", "#A27DFA"],
  dark: ["#705746", "#A29288"],
  steel: ["#B7B7CE", "#D1D1E0"],
  fairy: ["#D685AD", "#F4BDC9"],
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const endpoint = "https://pokeapi.co/api/v2/pokemon/";

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(`${endpoint}?limit=10`);
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const detailedResponse = await fetch(pokemon.url);
          const detailedData = await detailedResponse.json();

          return {
            name: pokemon.name,
            image: detailedData.sprites.front_default,
            imageBack: detailedData.sprites.back_default,
            types: detailedData.types,
          };
        })
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {pokemons.map((pokemon) => {
        const types = pokemon.types.map((t) => t.type.name);

        // 🎨 multi-type gradient
        const gradient =
          types.length > 1
            ? [
              gradientsByType[types[0]]?.[0] || "#ccc",
              gradientsByType[types[1]]?.[1] || "#eee",
            ]
            : gradientsByType[types[0]] || ["#ccc", "#eee"];

        return (
          <Link
            key={pokemon.name}
            href={{
              pathname: "/details/",
              params: { name: pokemon.name },
            }}
            asChild
          >
            <Pressable>
              <LinearGradient
                colors={gradient as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <Text style={styles.name}>{pokemon.name}</Text>

                {/* Types */}
                <View style={styles.typesContainer}>
                  {types.map((type) => (
                    <View key={type} style={styles.typeBadge}>
                      <Text style={styles.typeText}>{type}</Text>
                    </View>
                  ))}
                </View>

                {/* Images */}
                <View style={styles.imageRow}>
                  <Image source={{ uri: pokemon.image }} style={styles.image} />
                  <Image
                    source={{ uri: pokemon.imageBack }}
                    style={styles.image}
                  />
                </View>
              </LinearGradient>
            </Pressable>
          </Link>

        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
  },
  card: {
    padding: 16,
    borderRadius: 20,

    // 🔥 shadow
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textTransform: "capitalize",
  },
  typesContainer: {
    flexDirection: "row",
    gap: 8,
    marginVertical: 8,
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  imageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  image: {
    width: 100,
    height: 100,
  },
});