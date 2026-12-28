/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: "admin" | "manager" | "employee";
}

const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasRequiredRole, setHasRequiredRole] = useState(false);
  const [fallbackPath, setFallbackPath] = useState("/dashboard");

  useEffect(() => {
    const checkAuthAndRole = async (session: any) => {
      try {
        if (!session?.user) {
          setIsAuthenticated(false);
          setHasRequiredRole(false);
          setLoading(false);
          return;
        }

        setIsAuthenticated(true);

        if (!role) {
          setHasRequiredRole(true);
          setLoading(false);
          return;
        }

        const metaType = session.user.user_metadata?.account_type;
        const hasInviteManager = Boolean(session.user.user_metadata?.manager_id);
        const isEmployeeMeta = metaType === "employee" || hasInviteManager;

        const { data: roleData, error } = await supabase.rpc("has_role", {
          _user_id: session.user.id,
          _role: role,
        });

        if (!error && roleData === true) {
          setHasRequiredRole(true);
          setLoading(false);
          return;
        }

        // Verifica se usuário recém-cadastrado ainda não possui linha em user_roles
        const { data: existingRoles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id);

        const hasAnyRole = Array.isArray(existingRoles) && existingRoles.length > 0;

        if (!hasAnyRole) {
          if (role === "employee" && isEmployeeMeta) {
            setHasRequiredRole(true);
          } else if (role === "manager" && !isEmployeeMeta) {
            setHasRequiredRole(true);
          } else {
            setHasRequiredRole(false);
            setFallbackPath(isEmployeeMeta ? "/dashboard" : "/manager/dashboard");
          }
        } else {
          const roles = existingRoles.map((r) => r.role);
          setHasRequiredRole(false);
          setFallbackPath(roles.includes("manager") ? "/manager/dashboard" : "/dashboard");
        }

        setLoading(false);
      } catch (error) {
        console.error("Auth check error:", error);
        setIsAuthenticated(false);
        setHasRequiredRole(false);
        setLoading(false);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      checkAuthAndRole(session);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      checkAuthAndRole(session);
    });

    return () => subscription.unsubscribe();
  }, [role]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && !hasRequiredRole) {
    return <Navigate to={fallbackPath} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
