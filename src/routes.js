import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Favorites from "./pages/Favorites/index";
import Home from "./pages/Home/index";
import Profile from "./pages/Profile/index";
import Search from "./pages/Search/index";

const Tab = createBottomTabNavigator();

function Routes() {
	return (
		<Tab.Navigator
			screenOptions={{
				tabBarShowLabel: false,
				tabBarStyle: {
					position: "absolute",
					backgroundColor: "#fefbd8",
				},
			}}
		>
			<Tab.Screen
				name="Home"
				component={Home}
				options={{
					tabBarIcon: ({ color, size, focused }) => {
						if (focused) {
							return <Ionicons name="home" size={size} color={color} />;
						}
						return <Ionicons name="home-outline" size={size} color={color} />;
					},
				}}
			/>
			<Tab.Screen
				name="Search"
				component={Search}
				options={{
					tabBarIcon: ({ color, size, focused }) => {
						if (focused) {
							return <Ionicons name="search" size={size} color={color} />;
						}
						return <Ionicons name="search-outline" size={size} color={color} />;
					},
				}}
			/>
			<Tab.Screen
				name="Favorites"
				component={Favorites}
				options={{
					tabBarIcon: ({ color, size, focused }) => {
						if (focused) {
							return <Ionicons name="bookmark" size={size} color={color} />;
						}
						return (
							<Ionicons name="bookmark-outline" size={size} color={color} />
						);
					},
				}}
			/>
			<Tab.Screen
				name="Profile"
				component={Profile}
				options={{
					tabBarIcon: ({ color, size, focused }) => {
						if (focused) {
							return <Ionicons name="person" size={size} color={color} />;
						}
						return <Ionicons name="person-outline" size={size} color={color} />;
					},
				}}
			/>
		</Tab.Navigator>
	);
}

export default Routes;
