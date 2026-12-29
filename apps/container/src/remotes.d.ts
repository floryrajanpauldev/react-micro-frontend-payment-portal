declare module "auth/App" {
    import { ComponentType } from "react";

     interface AuthProps {
        onLogin: (email: string, password: string) => void;
    }

    const App: ComponentType<AuthProps>;
    export default App;
}

declare module "makePayment/App" {
    import { ComponentType } from "react";

    const App: ComponentType;
    export default App;
}

declare module "managePayments/App" {
    import { ComponentType } from "react";

    const App: ComponentType;
    export default App;
}