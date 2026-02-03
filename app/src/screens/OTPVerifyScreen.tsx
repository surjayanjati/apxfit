import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFormik } from 'formik';
import { theme } from '../theme/theme';
import { Button } from '../Modules/Button/Button';
import { BackButton } from '../Modules/BackButton';
import { useDispatch } from "react-redux";
import { userAsyncStorageUtils } from "../utils/asyncStorageUtils";
import { userService } from "../services/user.service";
import type { User } from "../Interface/userInterface";
import { setUser } from "../store/userSlice";
import { useSubmitHook } from '../hooks/useSubmitHook';
import { showErrorToast, showSuccessToast } from '../utils/toastUtils';

interface OTPFormValues {
  otp0: string;
  otp1: string;
  otp2: string;
  otp3: string;
}
//// Main functional component for the OTP Verify screen-------------------------------------/
export const OTPVerifyScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, submit } = useSubmitHook();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = React.useState<string>('');

  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    // Load email from AsyncStorage
    const loadEmail = async () => {
      try {
        const storedEmail = await userAsyncStorageUtils.getUserEmail();
        if (storedEmail) {
          setEmail(storedEmail);
        }
      } catch (error) {
        console.error('Error loading email:', error);
      }
    };
    loadEmail();
  }, []);

  const formik = useFormik<OTPFormValues>({
    initialValues: {
      otp0: '',
      otp1: '',
      otp2: '',
      otp3: '',
    },
    validate: (values: OTPFormValues) => {
      const errors: Partial<Record<keyof OTPFormValues, string>> = {};
      const otpArray = [values.otp0, values.otp1, values.otp2, values.otp3];
      
      // Check if all fields are filled
      const allFilled = otpArray.every((digit) => digit !== '');
      if (!allFilled) {
        // Find first empty field
        const firstEmptyIndex = otpArray.findIndex((digit) => digit === '');
        if (firstEmptyIndex !== -1) {
          errors[`otp${firstEmptyIndex}` as keyof OTPFormValues] = 'Required';
        }
      }

      // Validate each digit is numeric
      otpArray.forEach((digit, index) => {
        if (digit && !/^\d$/.test(digit)) {
          errors[`otp${index}` as keyof OTPFormValues] = 'Must be a digit';
        }
      });

      return errors;
    },
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values: OTPFormValues) => {
      try {
        const otpCode = [values.otp0, values.otp1, values.otp2, values.otp3].join('');
        const response = await submit(userService.otpVerify, {
          email,
          otp: otpCode,
        });
        if (response && response.success && response.data) {
          const fullRes = await userService.getMe();
          if (fullRes?.success && fullRes.data) {
            dispatch(setUser(fullRes.data as User));
          } else {
            dispatch(setUser(response.data as User));
          }
          showSuccessToast("OTP verified", "Redirecting to onboarding...");
          formik.resetForm();
          setTimeout(() => {
            (navigation as any).navigate("Onboarding");
          }, 500);
        } else {
          // Show error toast
          const errorMessage = response?.message || 'OTP verification failed. Please try again.';
          showErrorToast('OTP verification error', errorMessage);
          console.error('OTP verification error:', response?.message);
        }
      } catch (error: any) {
        // Show error toast for exceptions
        const errorMessage = error?.message || 'An unexpected error occurred. Please try again.';
        showErrorToast('OTP verification error', errorMessage);
        console.error('OTP verification error:', error);
      }
    },
  });

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) {
      // Handle paste
      const pastedOtp = value.split('').slice(0, 4).filter((char) => /^\d$/.test(char));
      const otpFields: (keyof OTPFormValues)[] = ['otp0', 'otp1', 'otp2', 'otp3'];
      
      pastedOtp.forEach((char, i) => {
        if (index + i < 4) {
          formik.setFieldValue(otpFields[index + i], char);
        }
      });
      
      // Focus last input or next available
      const nextIndex = Math.min(index + pastedOtp.length, 3);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    // Only allow digits
    if (value && !/^\d$/.test(value)) {
      return;
    }

    const fieldName = `otp${index}` as keyof OTPFormValues;
    formik.setFieldValue(fieldName, value);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace') {
      const fieldName = `otp${index}` as keyof OTPFormValues;
      const currentValue = formik.values[fieldName];
      
      if (!currentValue && index > 0) {
        // If current field is empty, focus previous and clear it
        const prevFieldName = `otp${index - 1}` as keyof OTPFormValues;
        formik.setFieldValue(prevFieldName, '');
        inputRefs.current[index - 1]?.focus();
      } else if (currentValue) {
        // Clear current field
        formik.setFieldValue(fieldName, '');
      }
    }
  };

  const otpArray = [formik.values.otp0, formik.values.otp1, formik.values.otp2, formik.values.otp3];
  const isOtpComplete = otpArray.every((digit) => digit !== '') && Object.keys(formik.errors).length === 0;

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
              Verify Email
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '400',
                color: theme.colors.gray.dark,
                lineHeight: 26,
              }}>
              We've sent a 4-digit code to{'\n'}
              <Text style={{ fontWeight: '600', color: theme.colors.gray.dark }}>
                { email || 'your email'}
              </Text>
            </Text>
          </View>

          {/* OTP Input Section */}
          <View style={{ marginBottom: theme.spacing.xxl }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: theme.spacing.md,
                marginBottom: theme.spacing.xl,
              }}>
              {otpArray.map((digit, index) => {
                const fieldName = `otp${index}` as keyof OTPFormValues;
                const hasError = formik.touched[fieldName] && formik.errors[fieldName];
                const fieldValue = formik.values[fieldName];
                
                return (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      inputRefs.current[index] = ref;
                    }}
                    value={fieldValue}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    onBlur={() => formik.setFieldTouched(fieldName, true)}
                    onKeyPress={({ nativeEvent }) =>
                      handleKeyPress(nativeEvent.key, index)
                    }
                    keyboardType="number-pad"
                    maxLength={1}
                    selectionColor={theme.colors.black}
                    style={{
                      flex: 1,
                      height: 60,
                      backgroundColor: theme.colors.gray.light,
                      borderRadius: theme.borderRadius.md,
                      borderWidth: 2,
                      borderColor: hasError
                        ? '#FF3B30'
                        : fieldValue
                        ? theme.colors.black
                        : theme.colors.gray.medium,
                      textAlign: 'center',
                      fontSize: 24,
                      fontWeight: '700',
                      color: theme.colors.black,
                    }}
                    selectTextOnFocus
                  />
                );
              })}
            </View>

            {/* Resend Code */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '400',
                  color: theme.colors.gray.dark,
                }}>
                Didn't receive the code?{' '}
              </Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: '600',
                    color: theme.colors.black,
                    textDecorationLine: 'underline',
                  }}>
                  Resend
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>

        {/* Verify Button - Fixed at Bottom */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg + 8,
            paddingBottom: insets.bottom + theme.spacing.lg,
            paddingTop: theme.spacing.md,
            backgroundColor: theme.colors.white,
            borderTopWidth: 1,
            borderTopColor: theme.colors.gray.light,
          }}>
          <Button
            buttonName="Verify"
            onPress={() => formik.handleSubmit()}
            variant="primary"
            disabled={!isOtpComplete || loading}
            loading={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
