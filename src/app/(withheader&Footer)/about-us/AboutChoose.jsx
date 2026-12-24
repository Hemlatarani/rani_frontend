'use client'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { SiVorondesign } from "react-icons/si";




export default function AboutChoose() {
    let apiBaseurl = process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://monsta-v1-backend.onrender.com/";

    let [chooseData, setChooseData] = useState([])

    let getchooseData = () => {
        axios.get(`${apiBaseurl}web/view/chooseview`)
            .then((res) => res.data)
            .then((finalres) => {

                setChooseData(finalres.chooseCollection)


                    ((error) => {
                        return (error)
                        // console.log("WHY CHOOSE US DATA hemlata:", finalres.chooseCollection);
                    })


            })
    }
    useEffect(() => {
        getchooseData()
    }, [])


    return (
        <>

            <section>
                <div className='max-w-6xl mx-auto  text-center'>
                    <h1 className='font-bold pt-25 text-3xl'>Why Choose Us?</h1>
                    <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-1 items-center  py-5'>


                        <div className=''>
                            {/* <img className='text-center mx-auto' src="" alt="" /> */}
                            <SiVorondesign className='text-center w-full max-w-[60px] h-[60px] 
                            mx-auto m-4 text-[#DEDCC4]'/>

                            <h1 className='font-bold'>Creative Design</h1>
                            <p className='italic py-5'>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>
                        <div className=''>
                            <img className='text-center mx-auto' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/89df96b6-b70d-463b-affb-58a74d49ed6b-1670161065.jpg" alt="" />
                            <h1 className='font-bold'>100% Mony Back Guarantee</h1>
                            <p className='italic py-5'>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>
                        <div className=''>
                            <img className='text-center mx-auto' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/eb6a7519-f0f9-469f-af25-4ba0536060fd-1670161090.jpg" alt="" />
                            <h1 className='font-bold'>Online Support 24/7</h1>
                            <p className='italic py-5'>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>

                    </div>


                </div>
                <div className='flex justify-center flex-wrap md:flex-nowrap py-10 text-center gap-5 px-3'>

                    {
                        chooseData.map((obj, index) => {
                            return (
                                <div className='mx-4'>
                                    <div className="w-full max-w-[500px] h-[250px] mx-auto overflow-hidden
                                     hover:scale-110 transition duration-300 ease-in-out object-cover rounded-lg">
                                        <img
                                            className="w-full h-full object-contain"
                                            src={obj.chooseImageNew}
                                            alt={obj.chooseNameNew}
                                        />
                                    </div>

                                    {/* <img className='text-center mx-auto' src={obj.chooseImageNew} alt="" /> */}
                                    <h1 className='font-bold py-5 '>{obj.chooseNameNew}</h1>
                                    <p className='  mx-3 text-center'>{obj.chooseMessageNew}</p>
                                </div>
                            )

                        })
                    }
                    {/* <div className='mx-4'>
                        <img className='text-center mx-auto' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/dbfbc372-1550-40ef-a372-19566e1776b2-1671213170.jpg" alt="" />
                        <h1 className='font-bold py-5'>What Do we Do?</h1>
                        <p className='  mx-3 text-center'>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.</p>
                    </div>
                    <div className=''>
                        <img className='text-center mx-auto' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0eb1dffc-23c4-4a66-bb02-f5028e3658d3-1671213170.jpg" alt="" />
                        <h1 className='font-bold py-5'>Our Mission</h1>
                        <p className='   mx-3 text-center'>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.</p>
                    </div>
                    <div className=''>
                        <img className='text-center mx-auto' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/028a3c98-0fb9-4fc0-8e7c-0076d254de41-1671213170.jpg" alt="" />
                        <h1 className='font-bold py-5'>History Of US</h1>
                        <p className='  mx-3 text-center'>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.

                        </p>
                    </div> */}

                </div>
            </section>
        </>
    )
}
