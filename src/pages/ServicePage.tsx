import { Navigate, useParams } from "react-router-dom";
import { getService } from "../data/servicesContent";
import { ServicePageView } from "../components/services/ServicePageView";
import { useLang } from "../i18n/lang";

export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const { to } = useLang();
  const page = slug ? getService(slug) : undefined;
  if (!page) return <Navigate to={to("/services")} replace />;
  return <ServicePageView page={page} />;
}
