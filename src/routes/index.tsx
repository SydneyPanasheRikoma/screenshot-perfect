import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Dumbbell,
  Flame,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import desktopHero from "@/assets/pro-lean-hero.png.asset.json";
import mobileHero from "@/assets/pro-lean-hero-mobile.png.asset.json";

type Product = {
  id: string;
  brand: string;
  name: string;
  category: string;
  variantOptions: string[];
  price: number;
  mrp: number;
  imagePosition: string;
};

type CartLine = { productId: string; quantity: number };

const products: Product[] = [
  {
    id: "gold-standard-whey",
    brand: "Optimum Nutrition",
    name: "Gold Standard 100% Whey",
    category: "Whey Protein",
    variantOptions: ["2 lb · Double Rich Chocolate", "5 lb · Vanilla Ice Cream"],
    price: 5599,
    mrp: 6599,
    imagePosition: "whey",
  },
  {
    id: "nitro-tech",
    brand: "MuscleTech",
    name: "Nitro-Tech Whey Protein",
    category: "Whey Protein",
    variantOptions: ["4 lb · Milk Chocolate", "2 lb · Vanilla"],
    price: 7199,
    mrp: 8499,
    imagePosition: "nitro",
  },
  {
    id: "mb-creatine",
    brand: "MuscleBlaze",
    name: "Creatine Monohydrate",
    category: "Creatine",
    variantOptions: ["250 g · Unflavoured", "100 g · Unflavoured"],
    price: 1299,
    mrp: 1699,
    imagePosition: "creatine",
  },
  {
    id: "avvatar-whey",
    brand: "Avvatar",
    name: "Avvatar Whey Protein",
    category: "Whey Protein",
    variantOptions: ["1 kg · Malai Kulfi", "2 kg · Chocolate"],
    price: 2999,
    mrp: 3499,
    imagePosition: "avvatar",
  },
  {
    id: "pintola-peanut-butter",
    brand: "Pintola",
    name: "High Protein Peanut Butter",
    category: "Peanut Butter & Oats",
    variantOptions: ["1 kg · Creamy", "1 kg · Chocolate"],
    price: 629,
    mrp: 799,
    imagePosition: "pintola",
  },
  {
    id: "pintola-oats",
    brand: "Pintola",
    name: "High Protein Oats",
    category: "Peanut Butter & Oats",
    variantOptions: ["1 kg · Classic", "1 kg · Chocolate"],
    price: 549,
    mrp: 699,
    imagePosition: "oats",
  },
  {
    id: "yogabar-oats",
    brand: "Yoga Bar",
    name: "High Protein Oats",
    category: "Peanut Butter & Oats",
    variantOptions: ["1 kg · Dark Chocolate", "1 kg · Fruit & Nut"],
    price: 499,
    mrp: 599,
    imagePosition: "yogabar",
  },
  {
    id: "myfitness-peanut-butter",
    brand: "MyFitness",
    name: "Chocolate Crispy Peanut Butter",
    category: "Peanut Butter & Oats",
    variantOptions: ["1 kg · Chocolate Crispy", "510 g · Chocolate Crispy"],
    price: 479,
    mrp: 599,
    imagePosition: "myfitness",
  },
];

const categories = [
  { name: "Whey Protein", number: "01" },
  { name: "Creatine", number: "02" },
  { name: "Mass Gainers", number: "03" },
  { name: "Pre-Workout & BCAA", number: "04" },
  { name: "Peanut Butter & Oats", number: "05" },
  { name: "Protein Bars & Snacks", number: "06" },
];

const brands = [
  "MuscleBlaze",
  "GNC",
  "MuscleTech",
  "Optimum Nutrition",
  "Wellcore",
  "Avvatar",
  "Pintola",
  "Yoga Bar",
  "Ronnie Coleman Signature Series",
  "Alpino",
  "MyFitness",
  "Dymatize",
  "Isopure",
];

const trustItems = [
  { label: "100% Authentic Products", Icon: BadgeCheck },
  { label: "Top Brands, Best Prices", Icon: Award },
  { label: "Fuel Your Fitness", Icon: Flame },
  { label: "Home Delivery Available", Icon: Truck },
];

const heroSlides = [
  {
    eyebrow: "PRO-LEAN NUTRITION · INDIA",
    firstLine: "New Beginning,",
    secondLine: "Better You!",
    subtext: "Trusted sports nutrition for every step of your fitness journey.",
  },
  {
    eyebrow: "YOUR FITNESS JOURNEY STARTS HERE",
    firstLine: "Train with",
    secondLine: "Purpose.",
    subtext: "Discover everyday essentials from the brands you trust.",
  },
  {
    eyebrow: "FUEL YOUR FITNESS",
    firstLine: "Stronger starts",
    secondLine: "with the right fuel.",
    subtext: "Explore nutrition for training days, rest days, and everything between.",
  },
];

const formatRupees = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const discountPercent = (mrp: number, price: number) =>
  Math.round(((mrp - price) / mrp) * 100);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Pro-Lean Nutrition | Fuel Your Fitness" },
      {
        name: "description",
        content:
          "Shop sports nutrition, protein, creatine, and everyday fitness essentials from trusted brands at Pro-Lean Nutrition.",
      },
      { property: "og:title", content: "Pro-Lean Nutrition | Fuel Your Fitness" },
      {
        property: "og:description",
        content:
          "Your fitness journey starts here. Discover trusted sports nutrition at Pro-Lean Nutrition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const reducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [cartLines, setCartLines] = useState<CartLine[]>([]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 40);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesBrand = !activeBrand || product.brand === activeBrand;
      const matchesCategory = !activeCategory || product.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(normalizedSearch);
      return matchesBrand && matchesCategory && matchesSearch;
    });
  }, [activeBrand, activeCategory, search]);

  const cartItems = useMemo(
    () =>
      cartLines.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [cartLines],
  );
  const cartCount = cartLines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const currentSlide = heroSlides[activeSlide] ?? heroSlides[0];

  function scrollToProducts() {
    document.getElementById("featured")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function chooseBrand(brand: string | null) {
    setActiveBrand(brand);
    setActiveCategory(null);
    scrollToProducts();
  }

  function chooseCategory(category: string | null) {
    setActiveCategory(category);
    setActiveBrand(null);
    scrollToProducts();
  }

  function addToBag(productId: string) {
    setCartLines((current) => {
      const existing = current.find((line) => line.productId === productId);
      if (existing) {
        return current.map((line) =>
          line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...current, { productId, quantity: 1 }];
    });
    setBagOpen(true);
  }

  function adjustQuantity(productId: string, change: number) {
    setCartLines((current) =>
      current
        .map((line) =>
          line.productId === productId ? { ...line, quantity: line.quantity + change } : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }

  function moveSlide(direction: number) {
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  function handleHeroTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleHeroTouchEnd(event: TouchEvent<HTMLElement>) {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    if (startX !== null && endX !== undefined && Math.abs(startX - endX) > 48) {
      moveSlide(startX > endX ? 1 : -1);
    }
    touchStartX.current = null;
  }

  return (
    <div className="pl-app">
      <header className="pl-header" data-scrolled={scrolled}>
        <div className="pl-container pl-header-inner">
          <Link to="/" className="pl-wordmark" aria-label="Pro-Lean Nutrition home">
            <Dumbbell aria-hidden="true" className="pl-wordmark-icon" />
            <span className="pl-wordmark-copy">
              <span className="pl-wordmark-main">PRO-LEAN</span>
              <span className="pl-wordmark-sub">NUTRITION</span>
            </span>
          </Link>

          <form
            className="pl-search pl-desktop-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              scrollToProducts();
            }}
          >
            <Search aria-hidden="true" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search supplements"
              aria-label="Search supplements"
            />
          </form>

          <nav className="pl-desktop-nav" aria-label="Main navigation">
            <a href="#featured">Shop</a>
            <a href="#brands">Brands</a>
            <a href="#offers">Offers</a>
            <a href="#store">Contact</a>
          </nav>

          <div className="pl-header-actions">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="pl-mobile-search-trigger"
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
              onClick={() => setMobileSearchOpen((open) => !open)}
            >
              {mobileSearchOpen ? <X /> : <Search />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="pl-cart-trigger"
              aria-label={`Open shopping bag, ${cartCount} items`}
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag aria-hidden="true" />
              <motion.span
                key={cartCount}
                className="pl-cart-count"
                initial={reducedMotion ? false : { scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                {cartCount}
              </motion.span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="pl-mobile-menu-trigger"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu aria-hidden="true" />
            </Button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileSearchOpen && (
            <motion.form
              className="pl-mobile-search"
              role="search"
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={(event) => {
                event.preventDefault();
                setMobileSearchOpen(false);
                scrollToProducts();
              }}
            >
              <Search aria-hidden="true" />
              <Input
                autoFocus
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
                placeholder="Search supplements"
                aria-label="Search supplements"
              />
            </motion.form>
          )}
        </AnimatePresence>
      </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="pl-mobile-sheet">
          <SheetHeader>
            <SheetTitle className="pl-sheet-title">PRO-LEAN</SheetTitle>
            <SheetDescription>Nutrition for your next personal best.</SheetDescription>
          </SheetHeader>
          <nav className="pl-mobile-nav" aria-label="Mobile navigation">
            {[
              ["Shop", "#featured"],
              ["Brands", "#brands"],
              ["Offers", "#offers"],
              ["Contact", "#store"],
            ].map(([label, href]) => (
              <SheetClose asChild key={label}>
                <a href={href} className="pl-mobile-nav-link">
                  {label}
                  <ChevronRight aria-hidden="true" />
                </a>
              </SheetClose>
            ))}
          </nav>
          <div className="pl-mobile-contact">
            <a href="tel:+917888151103">+91 78881 51103</a>
            <a href="https://instagram.com/proleannutrition" target="_blank" rel="noreferrer">
              @proleannutrition
            </a>
          </div>
        </SheetContent>
      </Sheet>

      <main>
        <section
          className="pl-hero"
          aria-label="Pro-Lean Nutrition featured collection"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
        >
          <img className="pl-hero-image pl-hero-image-desktop" src={desktopHero.url} alt="" />
          <img className="pl-hero-image pl-hero-image-mobile" src={mobileHero.url} alt="" />
          <div className="pl-hero-inner pl-container">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide}
                className="pl-hero-copy"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                {...(reducedMotion ? {} : { exit: { opacity: 0, y: -8 } })}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="pl-eyebrow pl-hero-eyebrow">
                  <span className="pl-eyebrow-mark" aria-hidden="true" />
                  {currentSlide?.eyebrow ?? "PRO-LEAN NUTRITION"}
                </p>
                <h1 className="pl-display pl-hero-title">
                  <span>{currentSlide?.firstLine ?? "New Beginning,"}</span>
                  <span>{currentSlide?.secondLine ?? "Better You!"}</span>
                </h1>
                <p className="pl-hero-subtitle">
                  {currentSlide?.subtext ?? "Your fitness journey starts here."}
                </p>
                <div className="pl-hero-actions">
                  <Button asChild className="pl-primary-button">
                    <a href="#featured">
                      Shop supplements
                      <ChevronRight aria-hidden="true" />
                    </a>
                  </Button>
                  <a className="pl-text-link" href="#store">
                    Visit the store <ChevronDown aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pl-hero-controls" aria-label="Banner controls">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="pl-hero-arrow"
                aria-label="Previous banner"
                onClick={() => moveSlide(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <div className="pl-hero-dots" role="group" aria-label="Choose a banner">
                {heroSlides.map((slide, index) => (
                  <Button
                    type="button"
                    key={slide.eyebrow}
                    variant="ghost"
                    size="icon"
                    aria-label={`Show banner ${index + 1}`}
                    aria-current={activeSlide === index ? "true" : undefined}
                    className={`pl-hero-dot${activeSlide === index ? " is-active" : ""}`}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="pl-hero-arrow"
                aria-label="Next banner"
                onClick={() => moveSlide(1)}
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
            <div className="pl-hero-index" aria-hidden="true">
              <span>{String(activeSlide + 1).padStart(2, "0")}</span>
              <span className="pl-hero-index-line" />
              <span>{String(heroSlides.length).padStart(2, "0")}</span>
            </div>
          </div>
        </section>

        <motion.section
          className="pl-trust-strip"
          aria-label="Store benefits"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="pl-container pl-trust-grid">
            {trustItems.map(({ label, Icon }) => (
              <div className="pl-trust-item" key={label}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="featured"
          className="pl-section pl-featured-section"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="pl-container">
            <div className="pl-section-heading pl-featured-heading">
              <div>
                <p className="pl-eyebrow">TRAINING ESSENTIALS</p>
                <h2 className="pl-display pl-section-title">Featured products</h2>
                <p className="pl-section-description">
                  Trusted nutrition to keep your momentum moving.
                </p>
              </div>
              <div className="pl-filter-summary" aria-live="polite">
                <span>{visibleProducts.length} sample products</span>
                {(activeBrand || activeCategory || search) && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="pl-clear-filter"
                    onClick={() => {
                      setActiveBrand(null);
                      setActiveCategory(null);
                      setSearch("");
                    }}
                  >
                    Clear filters <X aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>

            {(activeBrand || activeCategory) && (
              <div className="pl-active-filter">
                <span>Showing</span>
                <strong>{activeBrand ?? activeCategory}</strong>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="pl-product-grid">
                {visibleProducts.map((product, index) => {
                  const selectedVariant =
                    selectedVariants[product.id] ?? product.variantOptions[0] ?? "Standard";
                  const discount = discountPercent(product.mrp, product.price);
                  return (
                    <motion.article
                      key={product.id}
                      className="pl-product-card"
                      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                      {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.42, delay: index * 0.06, ease: "easeOut" }}
                      {...(reducedMotion ? {} : { whileHover: { y: -4 } })}
                    >
                      <div className="pl-product-image-wrap">
                        <img
                          className={`pl-product-image pl-product-image-${product.imagePosition}`}
                          src={desktopHero.url}
                          alt={`${product.name} sample placeholder image`}
                          loading="lazy"
                        />
                        <span className="pl-sample-badge">SAMPLE</span>
                        <span className="pl-discount-badge">{discount}% OFF</span>
                      </div>
                      <div className="pl-product-info">
                        <p className="pl-product-brand">{product.brand}</p>
                        <h3 className="pl-product-name">{product.name}</h3>
                        <label className="pl-variant-label" htmlFor={`variant-${product.id}`}>
                          Size &amp; flavour
                        </label>
                        <Select
                          value={selectedVariant}
                          onValueChange={(value) =>
                            setSelectedVariants((current) => ({ ...current, [product.id]: value }))
                          }
                        >
                          <SelectTrigger
                            id={`variant-${product.id}`}
                            className="pl-variant-select"
                            aria-label={`Choose size and flavour for ${product.name}`}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {product.variantOptions.map((option) => (
                              <SelectItem value={option} key={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <div className="pl-product-price-row">
                          <span className="pl-product-price">{formatRupees(product.price)}</span>
                          <span className="pl-product-mrp">{formatRupees(product.mrp)}</span>
                        </div>
                        <div className="pl-stock-status">
                          <span aria-hidden="true" />
                          Sample listing
                        </div>
                        <Button
                          type="button"
                          className="pl-add-button"
                          onClick={() => addToBag(product.id)}
                        >
                          <Plus aria-hidden="true" /> Add to bag
                        </Button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="pl-empty-products" role="status">
                <PackageCheck aria-hidden="true" />
                <p>No sample products match this selection yet.</p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setActiveBrand(null);
                    setActiveCategory(null);
                    setSearch("");
                  }}
                >
                  Show all products
                </Button>
              </div>
            )}
            <p className="pl-sample-note">
              Sample product imagery and prices are for preview and will be replaced in the store setup.
            </p>
          </div>
        </motion.section>

        <motion.section
          id="categories"
          className="pl-section pl-category-section"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="pl-container">
            <div className="pl-section-heading">
              <div>
                <p className="pl-eyebrow">FIND YOUR FOCUS</p>
                <h2 className="pl-display pl-section-title">Shop by category</h2>
              </div>
              <p className="pl-section-aside">The essentials for every training plan.</p>
            </div>
            <div className="pl-category-grid">
              {categories.map((category) => (
                <Button
                  type="button"
                  key={category.name}
                  variant="outline"
                  className={`pl-category-tile${activeCategory === category.name ? " is-active" : ""}`}
                  aria-pressed={activeCategory === category.name}
                  onClick={() => chooseCategory(activeCategory === category.name ? null : category.name)}
                >
                  <span className="pl-category-number">{category.number}</span>
                  <span className="pl-category-name">{category.name}</span>
                  <ChevronRight aria-hidden="true" />
                </Button>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="brands"
          className="pl-section pl-brands-section"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="pl-container">
            <div className="pl-section-heading">
              <div>
                <p className="pl-eyebrow">NAMES YOU KNOW</p>
                <h2 className="pl-display pl-section-title">Brands we offer</h2>
              </div>
              <p className="pl-section-aside">We also deal in all other nutrition brands.</p>
            </div>
            <div className="pl-brand-grid">
              {brands.map((brand, index) => (
                <Button
                  type="button"
                  key={brand}
                  variant="outline"
                  className="pl-brand-tile"
                  onClick={() => chooseBrand(brand)}
                  aria-label={`Show sample products from ${brand}`}
                >
                  <span className="pl-brand-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{brand}</span>
                  <ChevronRight aria-hidden="true" />
                </Button>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="offers"
          className="pl-section pl-store-section"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          {...(reducedMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="pl-container pl-store-layout">
            <div className="pl-store-copy">
              <p className="pl-eyebrow">IN-STORE EXCLUSIVES</p>
              <h2 className="pl-display pl-section-title">Make your next visit count.</h2>
              <div className="pl-offer-list">
                <div className="pl-offer-item">
                  <span className="pl-offer-index">01</span>
                  <p>Exciting offers &amp; special discounts on store visit!</p>
                </div>
                <div className="pl-offer-item">
                  <span className="pl-offer-index">02</span>
                  <p>Get freebies* on store visit purchases!</p>
                </div>
              </div>
              <p className="pl-terms-note">*Terms apply</p>
              <Button asChild className="pl-primary-button">
                <a href="https://wa.me/917888151103" target="_blank" rel="noreferrer">
                  Ask us on WhatsApp <MessageCircle aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div id="store" className="pl-store-details">
              <div className="pl-store-detail-heading">
                <span className="pl-store-icon"><MapPin aria-hidden="true" /></span>
                <div>
                  <p className="pl-eyebrow">COME BY</p>
                  <h3>Visit Pro-Lean Nutrition</h3>
                </div>
              </div>
              <address>
                Shop No. 111, First Floor,<br />
                Below Muscle Max Fitness,<br />
                Rajgruhi Business Hub,<br />
                <span className="pl-muted">CITY – PIN CODE TO BE ADDED</span>
              </address>
              <div className="pl-store-hours">
                <Clock3 aria-hidden="true" />
                <span>Store hours to be confirmed</span>
              </div>
              <div className="pl-map-placeholder" role="img" aria-label="Map location placeholder for Rajgruhi Business Hub">
                <span className="pl-map-road pl-map-road-one" />
                <span className="pl-map-road pl-map-road-two" />
                <span className="pl-map-road pl-map-road-three" />
                <span className="pl-map-pin"><MapPin aria-hidden="true" /></span>
                <span className="pl-map-caption">Rajgruhi Business Hub</span>
              </div>
              <div className="pl-contact-actions">
                <Button asChild variant="outline" className="pl-contact-button">
                  <a href="tel:+917888151103"><PhoneIcon /> Call us</a>
                </Button>
                <Button asChild variant="outline" className="pl-contact-button">
                  <a href="https://wa.me/917888151103" target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden="true" /> WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" className="pl-contact-button">
                  <a href="https://instagram.com/proleannutrition" target="_blank" rel="noreferrer">
                    <Instagram aria-hidden="true" /> Instagram
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="pl-footer">
        <div className="pl-container">
          <div className="pl-footer-main">
            <div className="pl-footer-brand-block">
              <Link to="/" className="pl-wordmark" aria-label="Pro-Lean Nutrition home">
                <Dumbbell aria-hidden="true" className="pl-wordmark-icon" />
                <span className="pl-wordmark-copy">
                  <span className="pl-wordmark-main">PRO-LEAN</span>
                  <span className="pl-wordmark-sub">NUTRITION</span>
                </span>
              </Link>
              <p>New Beginning, Better You!</p>
            </div>
            <div className="pl-footer-column">
              <h3>Explore</h3>
              <a href="#featured">Shop products</a>
              <a href="#categories">Categories</a>
              <a href="#brands">Brands</a>
              <a href="#offers">Store offers</a>
            </div>
            <div className="pl-footer-column">
              <h3>Contact</h3>
              <a href="tel:+917888151103">+91 78881 51103</a>
              <a href="https://wa.me/917888151103" target="_blank" rel="noreferrer">WhatsApp</a>
              <a href="https://instagram.com/proleannutrition" target="_blank" rel="noreferrer">@proleannutrition</a>
            </div>
            <div className="pl-footer-column pl-footer-compliance">
              <h3>Store details</h3>
              <span>FSSAI licence number to be added</span>
              <span>GST number to be added</span>
            </div>
          </div>
          <div className="pl-footer-bottom">
            <p className="pl-disclaimer">
              Food supplements are not medicines. Consult a doctor before use. Keep out of reach of children.
            </p>
            <p className="pl-copyright">© {new Date().getFullYear()} Pro-Lean Nutrition</p>
          </div>
        </div>
      </footer>

      <Sheet open={bagOpen} onOpenChange={setBagOpen}>
        <SheetContent side="right" className="pl-bag-sheet">
          <SheetHeader>
            <SheetTitle className="pl-sheet-title">Your bag <span>{cartCount}</span></SheetTitle>
            <SheetDescription>Sample listings shown for the homepage preview.</SheetDescription>
          </SheetHeader>
          {cartItems.length > 0 ? (
            <div className="pl-bag-content">
              <div className="pl-bag-lines">
                {cartItems.map(({ product, quantity }) => (
                  <div className="pl-bag-line" key={product.id}>
                    <img src={desktopHero.url} alt="" />
                    <div className="pl-bag-line-copy">
                      <span className="pl-product-brand">{product.brand}</span>
                      <strong>{product.name}</strong>
                      <span className="pl-bag-line-price">{formatRupees(product.price)}</span>
                      <div className="pl-quantity-controls" aria-label={`Quantity for ${product.name}`}>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Remove one ${product.name}`}
                          onClick={() => adjustQuantity(product.id, -1)}
                        >
                          <Minus aria-hidden="true" />
                        </Button>
                        <span>{quantity}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Add one ${product.name}`}
                          onClick={() => adjustQuantity(product.id, 1)}
                        >
                          <Plus aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${product.name} from bag`}
                      onClick={() => setCartLines((current) => current.filter((line) => line.productId !== product.id))}
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="pl-bag-subtotal">
                <span>Subtotal</span>
                <strong>{formatRupees(subtotal)}</strong>
              </div>
              <p className="pl-bag-note">Prices are sample placeholders. Checkout is not active in this stage.</p>
              <SheetClose asChild>
                <Button type="button" className="pl-primary-button pl-bag-continue">
                  Continue browsing
                </Button>
              </SheetClose>
            </div>
          ) : (
            <div className="pl-empty-bag">
              <ShoppingBag aria-hidden="true" />
              <p>Your bag is empty.</p>
              <SheetClose asChild>
                <Button asChild variant="outline">
                  <a href="#featured">Explore products</a>
                </Button>
              </SheetClose>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function PhoneIcon() {
  return <MessageCircle aria-hidden="true" className="pl-phone-icon" />;
}
