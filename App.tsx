import React, { useState } from "react";
import { Button, Image, Text, View, Alert, StyleSheet } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";

export default function App() {
	const [imageUri, setImageUri] = useState<string | null>(null);

	const handleTakePhoto = async () => {
		const { status, canAskAgain, granted } =
			await ImagePicker.requestCameraPermissionsAsync();

		if (!granted || status !== "granted") {
			let message = "Camera permission is required to take a photo.";

			if (!canAskAgain) {
				message +=
					"\n\nYou have denied camera access permanently. Please enable it in your device settings.";
			}

			Alert.alert("Permission denied", message);
			return;
		}

		const result = await ImagePicker.launchCameraAsync({
			allowsEditing: true,
			aspect: [1, 1], // square
			quality: 1,
		});

		if (!result.canceled && result.assets && result.assets.length > 0) {
			setImageUri(result.assets[0].uri);
		}
	};

	const handleReset = () => {
		setImageUri(null);
	};

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<Text style={styles.title}>Square Camera Picker</Text>
				<Button title="Take a photo" onPress={handleTakePhoto} />
				<View style={styles.previewContainer}>
					{imageUri ? (
						<>
							<Text style={styles.previewLabel}>Preview:</Text>
							<Image source={{ uri: imageUri }} style={styles.image} />
						</>
					) : (
						<Text style={styles.placeholderText}>No image selected yet.</Text>
					)}
				</View>
				{imageUri && <Button title="Reset" onPress={handleReset} />}
			</SafeAreaView>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 24,
		alignItems: "center",
		justifyContent: "flex-start",
		backgroundColor: "#fff",
	},
	title: {
		fontSize: 22,
		fontWeight: "600",
		marginBottom: 24,
	},
	previewContainer: {
		marginTop: 24,
		alignItems: "center",
	},
	previewLabel: {
		marginBottom: 8,
		fontWeight: "500",
	},
	image: {
		width: 250,
		height: 250, // square preview
		borderRadius: 12,
	},
	placeholderText: {
		marginTop: 12,
		color: "#666",
	},
});
