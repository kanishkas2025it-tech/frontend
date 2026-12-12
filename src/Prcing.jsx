

function Prcing() {
  return (
   <div className="pricing-page">

      <section className="pricing-header">
        <h1>Charges</h1>
        <p>Transparent pricing, no hidden charges.</p>
      </section>

      <section className="pricing-main">
        <div className="price-box">
          <h2>Equity Delivery</h2>
          <h1>₹0</h1>
          <p>Free investing in stocks</p>
        </div>

        <div className="price-box">
          <h2>Intraday</h2>
          <h1>₹20</h1>
          <p>Or 0.03%, whichever is lower</p>
        </div>

        <div className="price-box">
          <h2>Futures</h2>
          <h1>₹20</h1>
          <p>Or 0.03%, whichever is lower</p>
        </div>

        <div className="price-box">
          <h2>Options</h2>
          <h1>₹20</h1>
          <p>Per executed order</p>
        </div>
      </section>

      <section className="pricing-table-section">
        <h2>Brokerage charges</h2>

        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Brokerage</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Equity Delivery</td>
              <td>₹0</td>
            </tr>

            <tr>
              <td>Equity Intraday</td>
              <td>₹20 or 0.03%</td>
            </tr>

            <tr>
              <td>Futures</td>
              <td>₹20 or 0.03%</td>
            </tr>

            <tr>
              <td>Options</td>
              <td>₹20 per order</td>
            </tr>
          </tbody>
        </table>
      </section>

    </div>
  )
}


export default Prcing