import React, { useState, useEffect } from 'react'
import RangeSlider from 'react-range-slider-input'
import 'react-range-slider-input/dist/style.css'
import './style2.css'
import { PieChart } from 'react-minimal-pie-chart'

const App = () => {

  let [loanAmount, setLoanAmount] = useState(100000)
  let [tenure, setTenure] = useState(1)
  let [intrestRate, setIntrestRate] = useState(0.5)

  let [emi, setEmi] = useState(0)
  let [totalAmount, setTotalAmount] = useState(0)
  let [intAmount, setIntAmount] = useState(0)

  let [p, setP] = useState(0)
  let [i, setI] = useState(0)

  let handleAmount = (e) => {
    setLoanAmount(100000 * e[1])
  }

  let handleTenure = (e) => {
    setTenure(e[1])
  }

  let handleIntrestRate = (e) => {
    if (e[1] / 6.66 < 0.5) {
      setIntrestRate(0.5)
    } else {
      setIntrestRate(e[1] / 6.66)
    }
  }

  useEffect(() => {
    let r = (intrestRate / 100) / 12
    let n = tenure * 12

    let x = Math.pow(1 + r, n)
    let y = loanAmount * r * x
    let z = x - 1

    let emiValue = y / z

    let total = emiValue * n
    let interest = total - loanAmount

    setEmi(emiValue)
    setTotalAmount(total)
    setIntAmount(interest)

    setP((loanAmount * 100) / total)
    setI((interest * 100) / total)

  }, [loanAmount, tenure, intrestRate])

  return (
    <>
      <div className='container-fluid bg-info mx-auto'>
        <h3 className='text-center py-3'>
          <b>HOME LOAN EMI CALCULATOR</b>
        </h3>
      </div>

      <div className='container my-4 mx-auto'>
        <div className='row px-3'>

          <div className='col-md-6'>

            <div className='info'>
              <div>Loan Amount</div>
              <div className='border border-dark p-2'>
                ₹ {loanAmount.toLocaleString('en-IN')}
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={1000}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleAmount(e)}
            />

            <div className='info text-muted'>
              <div>1 lac</div>
              <div>10 cr</div>
            </div>

            <div className='info'>
              <div>Tenure (Years)</div>
              <div className='border border-dark p-2'>
                {tenure}
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={30}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleTenure(e)}
            />

            <div className='info text-muted'>
              <div>1 Year</div>
              <div>30 Year</div>
            </div>

            <div className='info'>
              <div>Interest Rate (%PA)</div>
              <div className='border border-dark p-2'>
                {intrestRate.toFixed(1)} %
              </div>
            </div>

            <RangeSlider
              className="single-thumb"
              defaultValue={[0, 1]}
              min={1}
              max={100}
              thumbsDisabled={[true, false]}
              rangeSlideDisabled={true}
              onInput={(e) => handleIntrestRate(e)}
            />

            <div className='info text-muted'>
              <div>0.5 %</div>
              <div>15 %</div>
            </div>

          </div>

          <div className='col-md-6 mt-4 mt-md-0'>

            <div className='row my-3 px-2'>

              <div className='col-md-4 col-12 text-center text-md-start'>
                <small>Monthly EMI</small>
                <h3>{emi ? Math.round(emi).toLocaleString('en-IN') : 0}</h3>

                <br />

                <small>Principal Amount</small>
                <h3>{loanAmount.toLocaleString('en-IN')}</h3>

                <br />

                <small>Interest Amount</small>
                <h3>{Math.round(intAmount).toLocaleString('en-IN')}</h3>

                <br />

                <small>Total Amount Payable</small>
                <h3>{Math.round(totalAmount).toLocaleString('en-IN')}</h3>
              </div>

              <div className='col-md-8 col-12 text-center my-3'>
                <PieChart
                  data={[
                    { title: 'Principal', value: p, color: '#0e47c4' },
                    { title: 'Interest', value: i, color: '#198fcf' }
                  ]}
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
