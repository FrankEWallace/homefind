import { motion } from "motion/react";
import { useState, useRef } from "react";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "./Button";

interface AuthScreenProps {
  onComplete: (phone: string) => void;
}

export function AuthScreen({ onComplete }: AuthScreenProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const handlePhoneSubmit = async () => {
    if (phone.length >= 10) {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoading(false);
      setStep("otp");
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleOtpSubmit = async () => {
    if (otp.every((digit) => digit !== "")) {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoading(false);
      onComplete(phone);
    }
  };

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary flex items-center justify-center shadow-custom-lg"
          >
            <Phone className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="mb-2">
            {step === "phone" ? "Welcome Back" : "Enter Verification Code"}
          </h2>
          <p className="text-text-secondary">
            {step === "phone"
              ? "Enter your phone number to continue"
              : `We sent a code to ${phone}`}
          </p>
        </div>

        {step === "phone" ? (
          <div className="space-y-6">
            <div>
              <label className="block mb-2">Phone Number</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
                  +255
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="712 345 678"
                  maxLength={10}
                  className="w-full pl-16 pr-4 py-3.5 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            <Button
              onClick={handlePhoneSubmit}
              className="w-full"
              size="lg"
              loading={loading}
              disabled={phone.length < 10}
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </Button>

            <p className="text-center text-sm text-text-secondary">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (otpInputs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-12 h-14 text-center text-xl rounded-xl bg-surface border-2 border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              ))}
            </div>

            <Button
              onClick={handleOtpSubmit}
              className="w-full"
              size="lg"
              loading={loading}
              disabled={otp.some((digit) => digit === "")}
            >
              Verify & Continue
            </Button>

            <button
              onClick={() => setStep("phone")}
              className="w-full text-center text-text-secondary hover:text-text-primary transition-colors"
            >
              Change phone number
            </button>

            <button className="w-full text-center text-primary hover:opacity-80 transition-opacity">
              Resend code
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
