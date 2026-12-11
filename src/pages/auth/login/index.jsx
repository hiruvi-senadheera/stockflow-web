import React, { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AuthLayout from "@/layouts/AuthLayout";
import { SidebarHeader } from "@/components/sidebar/com";
import { Eye, EyeOff } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { signInWithPassword } from "@/lib/auth";

const landingPageByRole = {
  "stock-manager": "/",
  "fdo": "/fdo/"
}

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
    setError("")
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("")
    setIsSubmitting(true)

    try{
      const user = await signInWithPassword(form)
      const destination = user && landingPageByRole[user.role]

      if(!destination){
        setError("Invalid email or password.")
        return
      }
      navigate(destination, {replace: true})
    }catch{
        setError("Unable to sign in. Please try again.")
    }finally{
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <SidebarHeader
        header={{
          title: "StockFlow",
          subtitle: "Inventory Management",
        }}
      />
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Login to your StockFlow account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 text-orange-500 font-semibold hover:text-orange-600"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    onChange={handleChange}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 mt-5"
            >
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to StockFlow?{" "}
            <NavLink to="/sign-up" className="font-medium text-orange-500 hover:underline">
              Sign up
            </NavLink>
          </p>

        </CardContent>
      </Card>
    </AuthLayout>
  );
}

export default Login;
