export default async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });

  try {
    const { referencia } = await req.json();
    const mensaje = `Hola, aboné mi consulta online. Referencia: ${referencia}`;
    const whatsapp = `https://wa.me/${process.env.WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
    const token = process.env.MP_ACCESS_TOKEN ?? '';
console.log('Empieza con:', token.slice(0, 8), '| Largo:', token.length);
    const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        items: [{
          title: 'Consulta online',
          quantity: 1,
          unit_price: Number(process.env.PRECIO_CONSULTA),
          currency_id: 'ARS',
        }],
        external_reference: referencia,
        back_urls: { success: whatsapp, pending: whatsapp },
        auto_return: 'approved',
      }),
    });

    const data = await r.json();
    if (!r.ok) {
      console.error(data);
      return Response.json({ error: 'No se pudo crear el pago' }, { status: 502 });
    }
    return Response.json({ url: data.init_point });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Error del servidor' }, { status: 500 });
  }
};

export const config = { path: '/api/crear-preferencia' };