export default function CheckoutPage() {
  return (
    <div className="space-y-3">
      <p className="text-sm uppercase tracking-[0.25em] text-gray-500">Checkout</p>
      <h1 className="text-3xl font-semibold">Flujo de pago pendiente</h1>
      <p className="text-sm text-gray-600">
        Aquí podrás conectar pasarelas y finalizar el pedido. La base de datos, carrito y catálogo ya están listos.
      </p>
    </div>
  );
}
