import React, { useState } from 'react';
import { Button } from '../../Modules/Button/Button';
import { GoogleIcon } from '../../static/icon';
import { theme } from '../../theme/theme';

interface GoogleSignInButtonProps {
  onSuccess?: (user: any) => void;
  onError?: (error: Error) => void;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  onSuccess,
  onError,
}) => {
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    
    try {
      // TODO: Implement Google Sign In logic
      // This is a placeholder for actual Google Sign In implementation
      // You would typically use @react-native-google-signin/google-signin
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Mock success response
      const mockUser = {
        id: 'google_user_123',
        email: 'user@gmail.com',
        name: 'Google User',
      };
      
      if (onSuccess) {
        onSuccess(mockUser);
      }
    } catch (error) {
      console.error('Google Sign In Error:', error);
      if (onError) {
        onError(error as Error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      buttonName=""
      icon={<GoogleIcon size={24} color={theme.colors.black} />}
      onPress={handleGoogleSignIn}
      variant="circular"
      loading={loading}
      disabled={loading}
      style={{
        width: 56,
        height: 56,
        backgroundColor: theme.colors.white,
        borderWidth: 2,
        borderColor: theme.colors.black,
      }}
    />
  );
};
