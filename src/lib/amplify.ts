import { Amplify } from "aws-amplify";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-south-1_Np4ZVxJki",
      userPoolClientId: "6jalprjqbd1joq8s7p0qh109rp",
      loginWith: { email: true },
      signUpVerificationMethod: "code",
    },
  },
});