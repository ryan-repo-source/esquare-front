import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import $ from 'jquery';
import secureLocalStorage from 'react-secure-storage';

const CheckoutForm = ({ ORD_ID, onClose }) => {
    const stripe = useStripe();
    const elements = useElements();
    let url;

    if (secureLocalStorage.getItem('login_data') !== null) {
        url = `https://beta.e-square.co.uk/order-detail/${ORD_ID}`;
    } else {
        url = `https://beta.e-square.co.uk/thankyou/${ORD_ID}`;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        $('.btn-theme.ss').addClass('loadin');

        if (!stripe || !elements) {
            return;
        }
        const result = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: url,
            },
        });
        console.log(result);
        if (result.error) {
            $('.msg-box').addClass('red').text(result.error.message);
            $('.btn-theme.ss').removeClass('loadin');
        }
    };

    return (
        <div className="checkout-wrapper">
            {/* Close Button */}

            <form onSubmit={handleSubmit} className="strip-checkout col-md-5">
                <button className="close-btn" onClick={onClose}>&times;</button>
                <PaymentElement />
                <button disabled={!stripe} className="btn-theme mt-4 ss">Pay Now</button>
            </form>
        </div>
    );
};

export default CheckoutForm;
