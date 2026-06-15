import { Route, Switch } from "wouter";
import { RunableBadge } from "@runablehq/website-runtime";
import Index from "./pages/index";
import CatalogPage from "./pages/catalog";
import ProductPage from "./pages/product";
import CartPage from "./pages/cart";
import AboutPage from "./pages/about";
import ContactsPage from "./pages/contacts";
import BlogPage from "./pages/blog";
import BlogPostPage from "./pages/blog-post";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <Navbar />
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/catalog" component={CatalogPage} />
        <Route path="/product/:id" component={ProductPage} />
        <Route path="/cart" component={CartPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contacts" component={ContactsPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/blog/:slug" component={BlogPostPage} />
      </Switch>
      <Footer />
      <RunableBadge />
    </div>
  );
}
