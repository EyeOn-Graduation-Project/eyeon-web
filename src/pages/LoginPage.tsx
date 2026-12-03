import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import UserIcon from "../assets/icons/user.svg?react";
import LoginHero from "../components/auth/LoginHero";
import Button from "../components/ui/Button";
import InfoNotice from "../components/ui/InfoNotice";
import PasswordField from "../components/ui/PasswordField";
import TextField from "../components/ui/TextField";
import { AuthError, isAuthenticated, login } from "../services/authService";

type FormErrors = {
  username?: string;
  password?: string;
  form?: string;
};

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!username.trim()) next.username = "اسم المستخدم مطلوب";
    if (!password) next.password = "كلمة المرور مطلوبة";
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setIsSubmitting(true);
    try {
      await login({ username: username.trim(), password });

      navigate("/overview", { replace: true });
    } catch (error) {
      setErrors({
        form:
          error instanceof AuthError
            ? error.message
            : "حدث خطأ غير متوقع، حاول مرة أخرى",
      });
      setIsSubmitting(false);
    }
  };

  if (isAuthenticated()) return <Navigate to="/overview" replace />;

  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-[665fr_775fr]">
      <LoginHero />

      <section className="flex items-center justify-center p-6">
        <div className="flex w-full max-w-[496px] flex-col gap-10">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-10"
          >
            <header className="flex flex-col gap-2">
              <p className="text-base font-bold text-secondary">
                مرحبًا بعودتك
              </p>
              <h1 className="text-h3 font-bold text-primary">تسجيل الدخول</h1>
              <p className="text-sm text-gray-500">
                أدخل بيانات حساب المشغّل للوصول إلى لوحة الإدارة.
              </p>
            </header>

            <div className="flex flex-col gap-6">
              <TextField
                id="username"
                name="username"
                autoComplete="username"
                label="اسم المستخدم"
                placeholder="أدخل اسم المستخدم"
                icon={<UserIcon className="h-6 w-6" aria-hidden="true" />}
                value={username}
                disabled={isSubmitting}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    username: undefined,
                    form: undefined,
                  }));
                }}
                error={errors.username}
                invalid={Boolean(errors.form)}
              />
              <PasswordField
                id="password"
                name="password"
                autoComplete="current-password"
                label="كلمة المرور"
                placeholder="أدخل كلمة المرور الخاصة بك"
                value={password}
                disabled={isSubmitting}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    password: undefined,
                    form: undefined,
                  }));
                }}
                error={errors.password ?? errors.form}
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                دخول إلى لوحة الإدارة
              </Button>
            </div>
          </form>

          <InfoNotice>
            لا تتوفر خاصية إنشاء حساب جديد. يتم إنشاء حسابات المشغّلين بواسطة
            مسؤول النظام.
          </InfoNotice>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
