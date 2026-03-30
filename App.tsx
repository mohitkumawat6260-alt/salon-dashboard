import React from "react";
import { StatusBar } from "react-native";
import { Provider } from "react-redux";
import { store } from "./src/store";
import Scheduler from "./src/screens/Scheduler";

const App = () => {
    return (
        <Provider store={store}>
            <StatusBar barStyle="dark-content" />
            <Scheduler />
        </Provider>
    );
};

export default App;
