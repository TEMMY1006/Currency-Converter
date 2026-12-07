import React from 'react'

const App = () => {
  return (
    <div className='container'>
      <section className='card'>
        <h1>Currency Converter</h1>

        <p>Convert your Currency in real time</p>

        <label>Enter Amount</label>
        <input type="number"  placeholder='Enter Amount' />


<section className='overall'>
        <div>
          <label>From </label>
          <select>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="JPY">JPY - Japanese Yen</option>
            <option value="CAD">CAD - Canadian Dollar</option>
          </select>
        </div>


        <button className='swap'>
          ⇄
        </button>


          <div>
          <label>To </label>
          <select>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="JPY">JPY - Japanese Yen</option>
            <option value="CAD">CAD - Canadian Dollar</option>
          </select>
        </div>
</section>


<button className='convert-btn'>Convert Currency</button>
      </section>




      

    </div>
  )
}

export default App