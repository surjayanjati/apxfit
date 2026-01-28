import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFormik } from 'formik';
import { theme } from '../theme/theme';
import { Button } from '../Modules/Button/Button';
import { BackButton } from '../Modules/BackButton';
import { TextInputModule } from '../Modules/TextInputModule';
import { PrivacyPolicyBottomSheet } from '../Modules/bottomsheet/PrivacyPolicyBottomSheet';
import { AppleSignInButton, GoogleSignInButton } from '../components/Login';
import { userAsyncStorageUtils } from '../utils/asyncStorageUtils';
import { useSubmitHook } from '../hooks/useSubmitHook';
import { userService } from '../services/user.service';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';



interface LoginFormValues {
  email: string;
  privacyAccepted: boolean;
}

///// Main functional component for the LoginScreen-------------------------------------/

export const LoginScreen: React.FC = () => {
    //// Exporting the curstom hook for the login -------------------------------------/
    const { loading, error, success, data, submit,setLoading } = useSubmitHook();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [showPrivacySheet, setShowPrivacySheet] = useState(false);

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: '',
      privacyAccepted: false,
    },
    validate: (values: LoginFormValues) => {
      const errors: Partial<Record<keyof LoginFormValues, string>> = {};
      
      if (!values.email) {
        errors.email = 'Email is required';
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(values.email)) {
          errors.email = 'Please enter a valid email address';
        }
      }

      if (!values.privacyAccepted) {
        errors.privacyAccepted = 'Privacy policy must be accepted';
      }

      return errors;
    },
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values: LoginFormValues) => {
      try {
        const response = await submit(userService.login, { email: values.email });
        if (response && response.success) {
          // Save email to AsyncStorage
          await userAsyncStorageUtils.saveUserEmail(values.email);
          // Show success toast
          showSuccessToast('Login successful', 'Redirecting to verification...');
          // Clear form fields
          formik.resetForm();
          // Navigate to OTP screen (no email param needed)
          setTimeout(() => {
            (navigation as any).navigate('OTPVerify');
          }, 500);
        } else {
          // Show error toast
          const errorMessage = response?.message || 'Login failed. Please try again.';
          showErrorToast('Login Error', errorMessage);
        }
      } catch (error: any) {
        // Show error toast for exceptions
        const errorMessage = error?.message || 'An unexpected error occurred. Please try again.';
        showErrorToast('Login Error', errorMessage);
        console.error('Login error:', error);
      }
    },
  });

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.white,
      }}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        {/* Back Button */}
        <View
          style={{
            position: 'absolute',
            top: insets.top + theme.spacing.sm,
            left: theme.spacing.lg + 8,
            zIndex: 10,
          }}>
          <BackButton onPress={handleBack} />
        </View>

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: insets.top + theme.spacing.xl + 60,
            paddingBottom: insets.bottom + theme.spacing.xl,
            paddingHorizontal: theme.spacing.lg + 8,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* Header Section */}
          <View style={{ marginBottom: theme.spacing.xxl }}>
            <Text
              style={{
                fontSize: 40,
                fontWeight: '800',
                color: theme.colors.black,
                marginBottom: theme.spacing.md,
                letterSpacing: -1.5,
              }}>
              Welcome Back
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '400',
                color: theme.colors.gray.dark,
                lineHeight: 26,
              }}>
              Sign in to continue your fitness journey
            </Text>
          </View>

          {/* Form and Social Buttons Section */}
          <View style={{ flex: 1 }}>
            {/* Email Input */}
            <TextInputModule
              label="Email"
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={formik.handleBlur('email')}
              error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
              containerStyle={{ marginBottom: theme.spacing.xl }}
            />

            {/* Or Divider */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: theme.spacing.xl,
              }}>
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: theme.colors.gray.medium,
                }}
              />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  color: theme.colors.gray.dark,
                  marginHorizontal: theme.spacing.md,
                }}>
                or
              </Text>
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: theme.colors.gray.medium,
                }}
              />
            </View>

            {/* Circular Social Buttons */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: theme.spacing.lg,
                marginBottom: theme.spacing.xxl + theme.spacing.lg,
              }}>
              {/* Apple Sign In Button */}
              <AppleSignInButton
                onSuccess={(user) => {
                  console.log('Apple Sign In Success:', user);
                  // Navigate to onboarding or home screen
                  (navigation as any).navigate('Onboarding');
                }}
                onError={(error) => {
                  console.error('Apple Sign In Error:', error);
                }}
              />

              {/* Google Sign In Button */}
              <GoogleSignInButton
                onSuccess={(user) => {
                  console.log('Google Sign In Success:', user);
                  // Navigate to onboarding or home screen
                  (navigation as any).navigate('Onboarding');
                }}
                onError={(error) => {
                  console.error('Google Sign In Error:', error);
                }}
              />
            </View>
          </View>

          {/* Privacy Policy Checkbox */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              marginTop: theme.spacing.xxl,
              marginBottom: theme.spacing.md,
            }}>
            <TouchableOpacity
              onPress={() => formik.setFieldValue('privacyAccepted', !formik.values.privacyAccepted)}
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 2,
                borderColor: formik.values.privacyAccepted ? theme.colors.black : theme.colors.gray.medium,
                backgroundColor: formik.values.privacyAccepted ? theme.colors.black : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: theme.spacing.sm,
                marginTop: 2,
              }}
              activeOpacity={0.7}>
              {formik.values.privacyAccepted && (
                <Text style={{ color: theme.colors.white, fontSize: 12, fontWeight: '700' }}>
                  ✓
                </Text>
              )}
            </TouchableOpacity>
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '400',
                  color: theme.colors.gray.dark,
                  lineHeight: 20,
                }}>
                I agree to the{' '}
              </Text>
              <TouchableOpacity onPress={() => setShowPrivacySheet(true)} activeOpacity={0.7}>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '400',
                    color: theme.colors.black,
                    textDecorationLine: 'underline',
                  }}>
                  Privacy Policy
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Get Started Button */}
          <View style={{ marginTop: theme.spacing.md, marginBottom: theme.spacing.xl }}>
            <Button
              buttonName="Let's Get Started"
              onPress={
                formik.values.email
                  ? () => formik.handleSubmit()
                  : () => {
                      // Navigate to onboarding if no email provided
                      (navigation as any).navigate('Onboarding');
                    }
              }
              variant="primary"
              loading={loading}
              disabled={
                loading ||
                (formik.values.email
                  ? !formik.isValid || !formik.values.privacyAccepted
                  : !formik.values.privacyAccepted)
              }
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Privacy Policy Bottom Sheet */}
      {showPrivacySheet && (
      <PrivacyPolicyBottomSheet
          visible={showPrivacySheet}
          onClose={() => setShowPrivacySheet(false)}
        />
      )}
    </SafeAreaView>
  );
};
