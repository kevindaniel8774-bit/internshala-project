export type RootStackParamList = {
    Splash: undefined;
    Onboarding: undefined;
    Login: undefined;
    ForgotPassword: { emailOrPhone?: string };
    OtpVerification: { emailOrPhone: string };
    ResetPassword: { token: string };
    Register: undefined;
    Home: undefined;
};
