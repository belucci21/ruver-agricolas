import { useState } from 'react';
import { emailLink, whatsappLink } from './links.js';
import { MAX_QUANTITY, validQuantity } from './order.js';

export default function FormatQuote({ products, format, setFormat, quantityInput }) {
  const [quantity, setQuantity] = useState('1');
  const [commune, setCommune] = useState('');
  const [preparedMessage, setPreparedMessage] = useState('');
  const [error, setError] = useState('');

  const message = format && validQuantity(quantity) && commune.trim()
    ? ['Hola, quiero cotizar el siguiente producto.',
      `Formato: ${format}`, `Cantidad de rollos: ${Number(quantity)}`,
      `Comuna: ${commune.trim()}`, 'Origen: web de RUVER / malla antimaleza'].join('\n')
    : '';

  function prepare(event) {
    event.preventDefault();
    setError(message ? '' : 'Selecciona un formato e indica una cantidad válida y la comuna.');
    setPreparedMessage(message);
  }

  return <form id="cotizar-formato" className="quote-form panel format-quote"
    aria-labelledby="format-quote-title" onSubmit={prepare}>
    <h3 id="format-quote-title">Cotiza un formato</h3>
    <label htmlFor="quote-format">Formato del rollo</label>
    <select id="quote-format" required value={format} onChange={event => {
      setPreparedMessage('');
      setFormat(event.target.value);
    }}>
      <option value="">Selecciona un formato</option>
      {products.map(([name]) => <option key={name}>{name}</option>)}
    </select>
    <div className="format-quote-fields">
      <div>
        <label htmlFor="quote-rolls">Cantidad de rollos</label>
        <input ref={quantityInput} id="quote-rolls" type="number" inputMode="numeric"
          min="1" max={MAX_QUANTITY} step="1" required value={quantity}
          onChange={event => { setPreparedMessage(''); setQuantity(event.target.value); }} />
      </div>
      <div>
        <label htmlFor="quote-commune">Comuna</label>
        <input id="quote-commune" autoComplete="address-level3" required maxLength={100}
          value={commune} onChange={event => { setPreparedMessage(''); setCommune(event.target.value); }} />
      </div>
    </div>
    <button className="button button-green" type="submit">Preparar cotización</button>
    <div role="status">{error}</div>
    {preparedMessage && preparedMessage === message && <div className="format-quote-channels">
      <p>Revisa y envía el mensaje desde el canal que elijas.</p>
      <a className="button button-green" href={whatsappLink(message)}
        target="_blank" rel="noopener noreferrer">Abrir en WhatsApp</a>
      <a className="button button-outline" href={emailLink('Cotización de malla antimaleza', message)}>
        Abrir en correo
      </a>
    </div>}
  </form>;
}
