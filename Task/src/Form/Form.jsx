import React, { useState } from 'react'

function Form(){
  
  return (
    <div>

    <div>
        <form>
            <label >
                Name<br/>
                <input type="text" required name='Name' placeholder='Enter your Name' onChange={submitHandle} />
            </label>
            <br/>
            <label>
                Email<br/>
                <input type="text" required name='Email' placeholder='Enter you Email'/>
            </label>
            <br/>
            <label >
                Phone<br/>
                <input type="number" required name='PhoneNumber' placeholder='Enter your Phone number' />
            </label>
            <br/>
            <label >
                City<br/>
                <input type="text" required name='City' placeholder='Enter your City'/>
            </label>
            <br/>
            <label>
                Food
               <input type="cheack" />
            </label>
            <br/>
            <button type='submit'>Submit</button>
        </form>
    </div>
    <div>
        <table>
            <thead>
                <tr>
                <th>No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>city</th>
                <th>Food</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    
                </tr>

            </tbody>
        </table>
    </div>
    </div>
    

  )
}

export default Form