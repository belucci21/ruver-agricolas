import { useRef, useState } from 'react';
import FormatQuote from './FormatQuote.jsx';
import { CATEGORIES } from './categories.js';
import { BLOG_POSTS } from './blog.js';
import { BlogLinks } from './Blog.jsx';
import catalog from './catalog.json';
import { money } from './order.js';
import { whatsappLink } from './links.js';
const CATEGORY_USES = {
 '/malla-antihelada': { title: 'Malla o manta antihelada de 17 g/m²', text: 'La malla antihelada del catálogo es un manto térmico de polipropileno no tejido de 17 g/m². Para elegir el rollo, compara su ancho y largo con el recorrido que debe cubrir sobre la cama o estructura. Considera fijaciones, bordes y uniones; la superficie nominal del material no siempre coincide con la superficie útil de terreno cubierta. El gramaje no garantiza una temperatura mínima de protección: revisa la ficha del producto y las condiciones de instalación.', path: '/blog/como-elegir-manta-antihelada', anchor: 'Guía para elegir manta antihelada de 17 g' },
 '/malla-raschel': { title: 'Raschel para rejas, cercos y cortavientos', text: '¿Buscas cubrir una reja o reducir vistas hacia un patio? Compara los formatos de raschel según medidas, color y sombra. La cobertura se coloca sobre un soporte adecuado y no sustituye la estructura del cerramiento.', path: '/blog/raschel-para-rejas-y-cercos', anchor: 'Cómo elegir raschel para rejas y cercos', second: '/blog/raschel-cortaviento-cultivos', secondAnchor: 'Qué revisar en un cortaviento agrícola' },
 '/malla-antimaleza': { title: 'Ground cover o tela para malezas', text: 'Si buscas ground cover, compara la ficha del material con la malla antimaleza del catálogo. Revisa ancho, largo, permeabilidad y condiciones de uso antes de confirmar una equivalencia.', path: '/blog/ground-cover-malla-antimaleza', anchor: 'Qué comparar al buscar ground cover' },
};
export function CategoryLinks() {
 return <section className="container seo-section"><h2>Insumos agrícolas por categoría</h2><p>RUVER atiende desde Quillota, Región de Valparaíso. Consulta medidas, precios y recomendaciones para preparar tu cotización.</p><div className="category-grid">{CATEGORIES.map(c => <a className="panel category-link" href={c.path} key={c.path}>{c.name} <span aria-hidden="true">↗</span></a>)}</div></section>;
}
export function CategoryPage({ category: c }) {
  const guide = BLOG_POSTS.find(post => post.category === c.path && !post.topic);
  const products = catalog.filter(product => product[0].startsWith(c.prefix));
  const useCase = CATEGORY_USES[c.path];
  const hasFormatQuote = c.path === '/malla-antimaleza' && products.length > 0;
  const [selectedFormat, setSelectedFormat] = useState('');
  const quantityInput = useRef(null);

  return <article className="legal-page">
    <div className="legal-hero">
      <div className="container">
        <nav aria-label="Ruta de navegación"><a href="/">Inicio</a> / {c.name}</nav>
        <h1>{c.name}</h1>
        <p className="legal-intro">{c.intro}</p>
        {hasFormatQuote
          ? <a className="button button-lime" href="#cotizar-formato">Cotizar por formato</a>
          : <a className="button button-lime"
            href={whatsappLink(`Hola, quiero cotizar ${c.name.toLowerCase()}. Mi comuna es: `)}
            target="_blank" rel="noopener noreferrer">Cotizar {c.name.toLowerCase()} ↗</a>}
      </div>
    </div>
    <div className="container legal-body">
      <h2>Formatos y precios</h2>
      <p>Pesos chilenos. El precio con IVA incluye el 19 %; el flete se confirma aparte. Consulta stock y condiciones antes de pagar.</p>
      {hasFormatQuote && <FormatQuote products={products} format={selectedFormat}
        setFormat={setSelectedFormat} quantityInput={quantityInput} />}
      <div className="catalog-scroll">
        <table className="seo-table">
          <thead><tr><th>Producto</th><th>Presentación</th><th>Neto</th><th>Con IVA</th></tr></thead>
          <tbody>{products.map(([name, net, unit]) => <tr key={name}>
            <td>
              {name}
              {hasFormatQuote && <button className="format-quote-row" type="button"
                aria-label={`Cotizar ${name}`}
                onClick={() => {
                  setSelectedFormat(name);
                  quantityInput.current?.focus();
                }}>Cotizar este formato</button>}
            </td>
            <td>{unit}</td>
            <td>{money(net)}</td>
            <td><strong>{money(net + Math.round(net * .19))}</strong></td>
          </tr>)}</tbody>
        </table>
      </div>
      <h2>Qué revisar antes de comprar</h2>
      <p>{c.advice}</p>
      {guide && <p>Amplía los criterios de elección en la guía <a href={guide.path}>{guide.headline.toLowerCase()}</a>.</p>}
      {useCase && <section>
        <h2>{useCase.title}</h2>
        <p>{useCase.text}</p>
        <p><a href={useCase.path}>{useCase.anchor}</a>
          {useCase.second && <> · <a href={useCase.second}>{useCase.secondAnchor}</a></>}
        </p>
      </section>}
      <h2>Preguntas frecuentes</h2>
      <h3>{c.question}</h3>
      <p>{c.answer}</p>
      <h3>¿Cómo confirmo el despacho?</h3>
      <p>Envíanos la variante, cantidad y comuna por WhatsApp o correo. Te confirmamos disponibilidad, flete y plazo antes del pago. Consulta <a href="/envios-y-devoluciones">envíos y devoluciones</a>.</p>
      <h3>¿Puedo armar un pedido en la web?</h3>
      <p>Sí. En <a href="/#pedido">Pedido y pago</a> puedes añadir productos, revisar el IVA y preparar el mensaje. El pedido y el pago se verifican de forma manual con RUVER.</p>
      <p><a href="/#contacto">Solicitar una cotización por correo</a> · <a href="/terminos">Condiciones de venta</a></p>
    </div>
    <BlogLinks category={c.path} />
    <CategoryLinks />
  </article>;
}
