import { ArrowDown, ArrowRight, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { catalogCategories, catalogProducts, type CatalogProduct } from "@/data/catalog";
import { openLeadForm } from "@/lib/lead-intent";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const catalogMetadata = { title: "Каталог промышленных протирочных материалов — ITS Pure", description: "Промышленные протирочные материалы ITS Pure для очистки, обезжиривания, подготовки поверхностей к окраске и деликатной полировки.", canonical: "https://its-pure.ru/catalog" };

function setCatalogMetadata() {
  document.title = catalogMetadata.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", catalogMetadata.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", catalogMetadata.canonical);
}

export function CatalogPage() {
  const [category, setCategory] = useState<string>("all"); const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const filteredProducts = category === "all" ? catalogProducts : catalogProducts.filter((product) => product.category === category);
  useEffect(() => { setCatalogMetadata(); }, []);
  return <main id="main"><section id="top" className="catalog-hero"><Container className="catalog-hero__content"><p className="eyebrow">ПРОТИРОЧНЫЕ МАТЕРИАЛЫ ITS PURE</p><h1>Каталог материалов для промышленной очистки</h1><p>Подберите материал для обезжиривания, удаления масел и вязких загрязнений, подготовки поверхности к окраске, антистатической обработки или деликатной полировки.</p><div className="hero__actions"><a className="button button--primary" href="#catalog-products">Подобрать материал <ArrowDown /></a><Button type="button" variant="secondary" onClick={() => openLeadForm({ sourceSection: "catalog-hero", intent: "catalog-consultation", requestText: "Консультация по каталогу протирочных материалов" })}>Получить консультацию</Button></div></Container></section>
  <section id="catalog-products" className="section catalog-section"><Container><SectionHeading eyebrow="Ассортимент" title="Выберите категорию" description="Показываем материалы по основному назначению. Для подбора под конкретный процесс оставьте заявку специалисту." /><div className="catalog-filters" aria-label="Категории материалов" role="group"><button type="button" className={`catalog-filter ${category === "all" ? "catalog-filter--active" : ""}`} onClick={() => setCategory("all")}>Все материалы</button>{catalogCategories.map((item) => <button type="button" key={item.id} className={`catalog-filter ${category === item.id ? "catalog-filter--active" : ""}`} onClick={() => setCategory(item.id)}>{item.name}</button>)}</div><p className="catalog-result-count">Материалов: {filteredProducts.length}</p><div className="catalog-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onDetails={() => setSelectedProduct(product)} />)}</div></Container></section>
  <section className="section section--sky"><Container><div className="catalog-cta"><div><p className="eyebrow">Подбор по задаче</p><h2>Не уверены, какой материал подходит под вашу задачу?</h2><p>Опишите загрязнение, поверхность, используемую химию и требования к процессу. Специалист ITS Pure предложит подходящий материал и формат поставки.</p></div><Button type="button" variant="secondary" onClick={() => openLeadForm({ sourceSection: "catalog-cta", intent: "catalog-material-selection", requestText: "Подбор протирочного материала по задаче" })}>Получить консультацию</Button></div></Container></section>
  <ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} /></main>;
}

function ProductCard({ product, onDetails }: { product: CatalogProduct; onDetails: () => void }) {
  const categoryName = catalogCategories.find((item) => item.id === product.category)?.name;
  const requestText = `Запрос цены: ${product.name}, артикул ${product.articles.join(", ")}`;
  return <article className="catalog-card"><div className="catalog-card__image"><img src={product.image.src} alt={product.image.alt} loading="lazy" decoding="async" /></div><div className="catalog-card__body"><p className="catalog-card__category">{categoryName}</p><h3>{product.name}</h3><p className="catalog-card__purpose">{product.purpose}</p><ul>{product.features.slice(0, 3).map((feature) => <li key={feature}><Check />{feature}</li>)}</ul><p className="catalog-card__article">Артикул: <b>{product.articles.join(", ")}</b></p><div className="catalog-card__actions"><button type="button" className="text-link" onClick={onDetails}>Подробнее <ArrowRight /></button><Button type="button" onClick={() => openLeadForm({ sourceSection: "catalog-product", selectedMaterial: product.name, intent: "price-request", requestText })}>Запросить цену</Button></div></div></article>;
}

function ProductDialog({ product, onClose }: { product: CatalogProduct | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (product && !dialog.open) dialog.showModal(); if (!product && dialog.open) dialog.close(); }, [product]);
  if (!product) return <dialog ref={dialogRef} className="product-dialog" />;
  const spec = product.specifications; const requestText = `Запрос цены: ${product.name}, артикул ${product.articles.join(", ")}`;
  return <dialog ref={dialogRef} className="product-dialog" aria-labelledby="product-dialog-title" onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="product-dialog__inner"><div className="product-dialog__header"><button type="button" className="product-dialog__close" onClick={onClose} aria-label="Закрыть подробности товара"><X /></button></div><p className="eyebrow">{catalogCategories.find((item) => item.id === product.category)?.name}</p><h2 id="product-dialog-title">{product.name}</h2><p className="product-dialog__purpose">{product.purpose}</p><p>{product.description}</p><div className="product-dialog__grid"><div><h3>Особенности</h3><ul className="product-dialog__features">{product.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul></div><dl><div><dt>Артикулы</dt><dd>{product.articles.join(", ")}</dd></div><div><dt>Цвет</dt><dd>{spec.colors.join(", ")}</dd></div><div><dt>Состав</dt><dd>{spec.composition}</dd></div>{spec.density && <div><dt>Плотность</dt><dd>{spec.density}</dd></div>}{spec.impregnation && <div><dt>Пропитка</dt><dd>{spec.impregnation}</dd></div>}<div><dt>Размеры</dt><dd>{spec.sizes.join(", ")}</dd></div><div><dt>Упаковка</dt><dd>{spec.packaging.join(", ")}</dd></div></dl></div>{product.variants && <div className="product-dialog__variants">{product.variants.map((variant) => <p key={variant.name}><b>{variant.name}:</b> {[...(variant.articles ?? []), ...(variant.sizes ?? []), ...(variant.packaging ?? [])].join(", ")}</p>)}</div>}<Button type="button" onClick={() => { onClose(); openLeadForm({ sourceSection: "catalog-dialog", selectedMaterial: product.name, intent: "price-request", requestText }); }}>Запросить цену</Button></div></dialog>;
}
