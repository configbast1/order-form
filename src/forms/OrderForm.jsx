import { useActionState, useEffect } from 'react';
import './css/OrderForm.css';

function OrderForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prevState, formData) => {
      try {
        const name    = formData.get('name');
        const email   = formData.get('email');
        const phone   = formData.get('phone');
        const address = formData.get('address');
        const comment = formData.get('comment');

        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, address, comment }),
        });

        const data = await response.json();
        console.log('Server response:', data);

        return { success: true, name, email, phone, address };
      } catch (error) {
        console.error('Error:', error);
        return { success: false, error: error.message };
      }
    },
    null
  );

  useEffect(() => {
    if (state) console.log('Form state:', state);
  }, [state]);

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout</h2>

      <form className="checkout-form" action={formAction}>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" name="name"
            placeholder="John Doe" required disabled={isPending} />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email"
            placeholder="john@example.com" required disabled={isPending} />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" name="phone"
            placeholder="+380 99 999 9999" required disabled={isPending} />
        </div>

        <div className="form-group">
          <label htmlFor="address">Delivery Address</label>
          <input id="address" type="text" name="address"
            placeholder="City, Street, House" required disabled={isPending} />
        </div>

        <div className="form-group">
          <label htmlFor="comment">Comment (optional)</label>
          <input id="comment" type="text" name="comment"
            placeholder="Any notes…" disabled={isPending} />
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? 'Placing order…' : 'Place Order'}
        </button>

      </form>

      {state && (
        <div className="result">
          <p className={state.success ? 'success' : 'error'}>
            {state.success
              ? '✓ Order placed successfully! Thank you.'
              : `✗ Error: ${state.error}`}
          </p>
          {state.success && (
            <pre>{JSON.stringify({ name: state.name, email: state.email, phone: state.phone, address: state.address }, null, 2)}</pre>
          )}
        </div>
      )}
    </div>
  );
}

export default OrderForm;
