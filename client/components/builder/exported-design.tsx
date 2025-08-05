import React, { useState } from "react";
import styled from "styled-components";
import { useAuth } from '@/hooks/use-auth';

const StyledWelcomebackspan = styled.span`
  color: #FFF09C;
  font-size: 39px;
  font-family: Helvetica;
  font-weight: 700;
  line-height: 46.80px;
  word-wrap: break-word;
`;

const StyledContinuespan = styled.span`
  color: var(--Color-Text-neutral, white);
  font-size: 20px;
  font-family: Helvetica;
  font-weight: 400;
  line-height: 24px;
  word-wrap: break-word;
`;

const StyledDonthaveanaccountspan = styled.span`
  color: var(--Color-Text-neutral, white);
  font-size: 13px;
  font-family: Allerta;
  font-weight: 400;
  line-height: 15.60px;
  word-wrap: break-word;
`;

const StyledSignupspan = styled.span`
  color: var(--Color-Surface-accent, #128455);
  font-size: 13px;
  font-family: Allerta;
  font-weight: 400;
  line-height: 15.60px;
  word-wrap: break-word;
`;

const StyledOrspan = styled.span`
  color: #03A9F4;
  font-size: 16px;
  font-family: Helvetica;
  font-weight: 400;
  line-height: 19.20px;
  word-wrap: break-word;
`;

const StyledLine1 = styled.div`
  width: 150px;
  height: 0px;
  left: 150px;
  top: 0px;
  position: absolute;
  transform: rotate(180deg);
  transform-origin: top left;
  outline: 1px #03A9F4 solid;
  outline-offset: -0.50px;
`;

const StyledLine2 = styled.div`
  width: 150px;
  height: 0px;
  left: 352px;
  top: 0px;
  position: absolute;
  transform: rotate(180deg);
  transform-origin: top left;
  outline: 1px #03A9F4 solid;
  outline-offset: -0.50px;
`;

const StyledContinuewithgooglespan = styled.span`
  color: var(--Color-Text-neutral, white);
  font-size: 16px;
  font-family: Helvetica;
  font-weight: 400;
  line-height: 19.20px;
  word-wrap: break-word;
`;

const StyledTitle = styled.div`
  width: 352px;
  height: 62px;
  left: 580px;
  top: 209px;
  position: absolute;
`;

const StyledButton = styled.button`
  width: 352px;
  height: 52px;
  padding-left: 130px;
  padding-right: 130px;
  padding-top: 13px;
  padding-bottom: 13px;
  left: 580px;
  top: 381px;
  position: absolute;
  background: var(--Color-Surface-accent, #128455);
  overflow: hidden;
  border-radius: 4px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  display: inline-flex;
`;

const StyledTextBox = styled.input`
  width: 352px;
  height: 52px;
  padding-left: 16px;
  padding-right: 16px;
  padding-top: 13px;
  padding-bottom: 13px;
  left: 580px;
  top: 300px;
  position: absolute;
  overflow: hidden;
  border-radius: 4px;
  outline: 1px white solid;
  outline-offset: -1px;
  background: transparent;
  color: white;
  border: none;
  font-size: 20px;
  font-family: Helvetica;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
`;

const StyledTextButton = styled.button`
  width: 45px;
  height: 16px;
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
`;

const StyledSeperator = styled.div`
  width: 352px;
  height: 38px;
  left: 579px;
  top: 494px;
  position: absolute;
`;

const StyledSignup = styled.div`
  left: 649.50px;
  top: 449px;
  position: absolute;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 14px;
  display: inline-flex;
`;

const StyledImageButton = styled.button`
  width: 352px;
  height: 52px;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 8px;
  padding-bottom: 8px;
  left: 580px;
  top: 548px;
  position: absolute;
  overflow: hidden;
  border-radius: 4px;
  outline: 1px var(--Color-Border-light, #ACACB1) solid;
  outline-offset: -1px;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  display: inline-flex;
  background: transparent;
  cursor: pointer;
`;

const StyledImageButton01 = styled.button`
  width: 352px;
  height: 52px;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 8px;
  padding-bottom: 8px;
  left: 580px;
  top: 608px;
  position: absolute;
  overflow: hidden;
  border-radius: 4px;
  outline: 1px var(--Color-Border-light, #ACACB1) solid;
  outline-offset: -1px;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  display: inline-flex;
  background: transparent;
  cursor: pointer;
`;

const StyledImageButton02 = styled.button`
  width: 352px;
  height: 52px;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 8px;
  padding-bottom: 8px;
  left: 580px;
  top: 668px;
  position: absolute;
  overflow: hidden;
  border-radius: 4px;
  outline: 1px var(--Color-Border-light, #ACACB1) solid;
  outline-offset: -1px;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  display: inline-flex;
  background: transparent;
  cursor: pointer;
`;

const StyledLogin = styled.div`
  width: 1512px;
  height: 982px;
  left: 0px;
  top: 0px;
  position: relative;
  overflow: hidden;
  background: #0F0F0F;
`;

const StyledIconGoogle = styled.div`
  width: 36px;
  height: 36px;
  position: relative;
  overflow: hidden;
`;

const StyledIconMicrosoft = styled.div`
  width: 36px;
  height: 36px;
  position: relative;
  overflow: hidden;
`;

const StyledIconApple = styled.div`
  width: 36px;
  height: 36px;
  position: relative;
  overflow: hidden;
`;

const StyledVector = styled.div`
  width: 30px;
  height: 30px;
  left: 3px;
  top: 3px;
  position: absolute;
  background: #FFC107;
`;

const StyledVector01 = styled.div`
  width: 23.48px;
  height: 11.63px;
  left: 4.73px;
  top: 3px;
  position: absolute;
  background: #FF3D00;
`;

const StyledVector02 = styled.div`
  width: 23.41px;
  height: 11.96px;
  left: 4.65px;
  top: 21.04px;
  position: absolute;
  background: #4CAF50;
`;

const StyledVector03 = styled.div`
  width: 15px;
  height: 14.12px;
  left: 18px;
  top: 15px;
  position: absolute;
  background: #1976D2;
`;

const StyledVector04 = styled.div`
  width: 12px;
  height: 12px;
  left: 16.50px;
  top: 16.50px;
  position: absolute;
  transform: rotate(-180deg);
  transform-origin: top left;
  background: #FF5722;
`;

const StyledVector05 = styled.div`
  width: 12px;
  height: 12px;
  left: 31.50px;
  top: 16.50px;
  position: absolute;
  transform: rotate(-180deg);
  transform-origin: top left;
  background: #4CAF50;
`;

const StyledVector06 = styled.div`
  width: 12px;
  height: 12px;
  left: 31.50px;
  top: 31.50px;
  position: absolute;
  transform: rotate(-180deg);
  transform-origin: top left;
  background: #FFC107;
`;

const StyledVector07 = styled.div`
  width: 12px;
  height: 12px;
  left: 16.50px;
  top: 31.50px;
  position: absolute;
  transform: rotate(-180deg);
  transform-origin: top left;
  background: #03A9F4;
`;

const StyledVector08 = styled.div`
  width: 28.46px;
  height: 33.12px;
  left: 3.60px;
  top: 0.72px;
  position: absolute;
  background: black;
`;

export default function ExportedDesign() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithEmail } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsLoading(true);
    try {
      await signInWithEmail(email);
    } catch (error) {
      console.error('Error signing in:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: 'google' | 'microsoft' | 'apple') => {
    setIsLoading(true);
    try {
      await signIn(provider);
    } catch (error) {
      console.error('Error signing in:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StyledLogin>
      <StyledTitle>
        <StyledWelcomebackspan>Saint-GPT</StyledWelcomebackspan>
      </StyledTitle>
      
      <form onSubmit={handleEmailSubmit}>
        <StyledTextBox
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          required
          disabled={isLoading}
        />
        
        <StyledButton type="submit" disabled={isLoading || !email.trim()}>
          <StyledContinuespan>{isLoading ? 'Sending...' : 'Continue'}</StyledContinuespan>
        </StyledButton>
      </form>

      <StyledSignup>
        <StyledDonthaveanaccountspan>Don't have an account?</StyledDonthaveanaccountspan>
        <StyledTextButton>
          <StyledSignupspan>Sign up</StyledSignupspan>
        </StyledTextButton>
      </StyledSignup>

      <StyledSeperator>
        <StyledOrspan>OR</StyledOrspan>
        <StyledLine1 />
        <StyledLine2 />
      </StyledSeperator>

      <StyledImageButton onClick={() => handleOAuthSignIn('google')} disabled={isLoading}>
        <StyledIconGoogle>
          <StyledVector />
          <StyledVector01 />
          <StyledVector02 />
          <StyledVector03 />
        </StyledIconGoogle>
        <StyledContinuewithgooglespan>Continue with Google</StyledContinuewithgooglespan>
      </StyledImageButton>

      <StyledImageButton01 onClick={() => handleOAuthSignIn('microsoft')} disabled={isLoading}>
        <StyledIconMicrosoft>
          <StyledVector04 />
          <StyledVector05 />
          <StyledVector06 />
          <StyledVector07 />
        </StyledIconMicrosoft>
        <StyledContinuewithgooglespan>Continue with Microsoft Account</StyledContinuewithgooglespan>
      </StyledImageButton01>

      <StyledImageButton02 onClick={() => handleOAuthSignIn('apple')} disabled={isLoading}>
        <StyledIconApple>
          <StyledVector08 />
        </StyledIconApple>
        <StyledContinuewithgooglespan>Continue with Apple</StyledContinuewithgooglespan>
      </StyledImageButton02>
    </StyledLogin>
  );
}
