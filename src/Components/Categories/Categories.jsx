import React from 'react'
import './Categories.module.css'

import music from '../../Assets/images/music.jpeg'
import men from '../../Assets/images/men-fashion.jpeg'
import women from '../../Assets/images/women-fashion.jpeg'
import market from '../../Assets/images/super-market.png'
import baby from '../../Assets/images/baby.png'
import home from '../../Assets/images/home.png'
import book from '../../Assets/images/book.png'
import beauty from '../../Assets/images/beauty.png'
import mobil from '../../Assets/images/mobils.png'
import electronics from '../../Assets/images/electronics.png'



export default function Categories() {
  return (
    <div>
      <div class="container">
            <div class="title text-center fw-bold py-5 text-main">
                <h1>All Categories</h1> 
            </div>
            <div class="row gy-4">

                <div class="col-md-4" >
                    <div class="card">
                        <img src={music} width="100" height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://www.amazon.eg/-/en/Musical-Instruments/b?ie=UTF8&node=18022218031">Music</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={men} width="100"  height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://mensclubcollection.com/collections/mens-clothes?srsltid=AfmBOoqCgW1jGi0Gm_k5RkyIcErZu0fuSHSO6GAk2_BDpnR9HxPx8b9f">Men's Fashion</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={women} width="100"  height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://www.jumia.com.eg/ar/womens-fashion/?srsltid=AfmBOopnGsKBLscSCVVSrCMo9PG17dAf5AHmo54grS6-eVlwEHGgyXaf">Women's Fashion</a>
                            </h2>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-4">
                    <div class="card">
                        <img src={market} width="100" height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://www.hyperone.com.eg/ar/categories/grocery/cooking-essentials?sortBy=position&sortOrder=ASC">SuperMarket</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={baby} width="100" height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://www.noon.com/egypt-en/toys-and-games/baby-and-toddler-toys/">Baby & Toys</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={home} width="100" height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://homethings.in/?srsltid=AfmBOorTT4GQuC_lt701CEtfCoXvSn_0Niyj3nNx-E3XTkXZlML36yY2">Home</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={book} width="100" height="400" class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://cherryblossom-books.com/shop/">Books</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={beauty}  width="100" height="400" class="w-100 "  alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://beautyhealth.sa/?srsltid=AfmBOoot8-ffkAQzUT56paol8GaZxIdl9kF0tOes6zyoS_gmmhF4vlH-">Beauty & Health</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={mobil}  width="100" height="400"class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://shop.orange.eg/ar/mobiles">Mobiles</a>
                            </h2>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="card">
                        <img src={electronics}  width="100" height="400"class="w-100 " alt="img"></img>
                        <div class="card-body">
                            <h2 class="text-center">
                                <a href="https://www.noon.com/egypt-en/electronics/">Electronics</a>
                            </h2>
                        </div>
                    </div>
                </div>

            </div>
      </div>
    </div>
  )
}
