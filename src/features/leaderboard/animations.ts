import { keyframes } from "@mui/system";

export const confettiFall = keyframes`
  0% {
    transform: translateY(-20px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(380px) rotate(700deg);
    opacity: 0;
  }
`;

export const prizePop = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  60% {
    opacity: 1;
    transform: scale(1.06);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

export const createWinnerGlow = (softColor: string, strongColor: string) => keyframes`
  0%, 100% {
    text-shadow: 0 0 8px ${softColor};
  }
  50% {
    text-shadow: 0 0 18px ${strongColor};
  }
`;
