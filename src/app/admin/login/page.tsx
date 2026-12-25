import LoginForm from "@/components/admin/LoginForm";
import { isDemoMode } from "@/lib/demo-mode";

export default function AdminLoginPage() {
  return <LoginForm demoMode={isDemoMode()} />;
}
