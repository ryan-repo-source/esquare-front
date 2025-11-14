import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useProductContext } from '../context/productcontext';
import ProductBox from '../components/ProductBox';
import MultiRangeSlider from "../components/MultiRangeSlider";
import $ from 'jquery';
import axios from 'axios';

const Category = () => {
    const { type, cate } = useParams();
    const { products, getCatg, getParCatg } = useProductContext();
    const [price_fltr, SetPriceFltr] = useState({ min: 0, max: 100000 });
    const [cat_fltr, SetCatFltr] = useState([]);
    const [color_fltr, SetColorFltr] = useState('');
    const [size_fltr, SetSizeFltr] = useState('');
    const [isMobile, setIsMobile] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);


    const [fitly_C, setFitly_C] = useState(null);
    const [fitly_S, setFitly_S] = useState(null);
    const getFiltr_C = (name) => {
        axios.get(`https://beta.e-square.co.uk:3002/get-filters/${name}`).then((res) => {
            setFitly_C(res.data);
        })
    }

    const getFiltr_S = (name) => {
        axios.get(`https://beta.e-square.co.uk:3002/get-filters/${name}`).then((res) => {
            setFitly_S(res.data);
        })
    }

    useEffect(() => {
        getFiltr_C('color');
        getFiltr_S('size');
    }, [])

    let typ = null;
    let categ = '';
    if (getParCatg !== null && getCatg !== null) {
        getParCatg.filter((cat) => {
            return type.toLowerCase() === cat.name.toLowerCase()
        }).map((cat) => {
            typ = cat.id;
        })
        if (cate !== undefined) {
            getCatg.filter((cat) => {
                return cate.toLowerCase() === cat.name.toLowerCase()
            }).map((cat) => {
                categ = cat.id;
            })
        }
    }

    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth <= 768); // Adjust breakpoint as needed
        };
        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);
        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    useEffect(() => {
        $('.frequently-list .panel-body ul li label').unbind().click(function () {
            let arr = [];
            $('[name="catogery"]:checked').each(function () {
                let val = $(this).val();
                arr.push(val);
            });
            SetCatFltr(arr);
        });
    });

    const FilterColor = (e) => {
        $('.active-clrr').removeClass('active-clrr');
        e.target.classList.add('active-clrr');
        SetColorFltr(e.target.innerText);
    };

    const FilterSize = (e) => {
        $('.active-szz').removeClass('active-szz');
        e.target.classList.add('active-szz');
        SetSizeFltr(e.target.innerText);
    };

    if (typ === null) {
        return <div className='Loading'></div>
    }

    return (
        <>
            <section className="productsec product-page-sec all-section">
                <div className="container">
                    <div className="row">
                        <div className='col-lg-4 col-md-6'>
                            <div className='cate-boxxtype'>
                                <h2>Type : {type}</h2>
                            </div>
                        </div>
                        {cate === undefined || cate === '' ? false :
                            <div className='col'>
                                <div className='cate-boxxtype'>
                                    <h2>Category : {cate}</h2>
                                </div>
                            </div>}
                    </div>
                    <div className="row mt-md-5 mt-3">
                        {isMobile && (
                            <div className="col-12 mb-3">
                                <button
                                    className="btn-filter"
                                    onClick={() => setShowSidebar(true)}
                                >
                                    <svg viewBox="0 0 512 512" height="1em">
                                        <path
                                            d="M0 416c0 17.7 14.3 32 32 32l54.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-246.7 0c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48L32 384c-17.7 0-32 14.3-32 32zm128 0a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM320 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm32-80c-32.8 0-61 19.7-73.3 48L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l246.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48l54.7 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-54.7 0c-12.3-28.3-40.5-48-73.3-48zM192 128a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm73.3-64C253 35.7 224.8 16 192 16s-61 19.7-73.3 48L32 64C14.3 64 0 78.3 0 96s14.3 32 32 32l86.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 128c17.7 0 32-14.3 32-32s-14.3-32-32-32L265.3 64z"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                        )}
                        {!isMobile && (
                            <div className="col-lg-3 col-md-12">
                                <div className="filter-sec">
                                    <div className='price-range'>
                                        <h4>Price Range</h4>
                                        <MultiRangeSlider
                                            min={0}
                                            max={100000}
                                            onChange={({ min, max }) => {
                                                setTimeout(function () {
                                                    SetPriceFltr({ min: min, max: max })
                                                }, 50)
                                            }}
                                        />
                                    </div>
                                    <div className='color-filtr'>
                                        <h4>Color Filter</h4>
                                        <div className="color-list">
                                            {fitly_C ? fitly_C.map((c) => {
                                                return <label onClick={FilterColor}>{c.variant}</label>
                                            }) : <div className='Loading p-0 h-auto' />}
                                            <label className='bg-dark text-white' onClick={() => { SetColorFltr(''); $('.active-clrr').removeClass('active-clrr') }}>Reset</label>
                                        </div>
                                    </div>
                                    <div className='color-filtr'>
                                        <h4>Size Filter</h4>
                                        <div className="color-list">
                                            {fitly_S ? fitly_S.map((s) => {
                                                return <label onClick={FilterSize}>{s.variant}</label>
                                            }) : <div className='Loading p-0 h-auto' />}
                                            <label className='bg-dark text-white' onClick={() => { SetSizeFltr(''); $('.active-szz').removeClass('active-szz') }}>Reset</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="col-lg-9 col-md-12">
                            <div className="row">
                                {products.filter((pd) => {
                                    return typ.toString() === pd.type_category.toString();
                                }).filter((pd) => {
                                    if (cate === undefined) {
                                        return pd
                                    } else {
                                        return categ.toString() === pd.sub_category.toString();
                                    }
                                }).filter((pd) => {
                                    return pd.price >= price_fltr.min && pd.price <= price_fltr.max
                                }).filter((pd) => {
                                    if (color_fltr === '') return pd
                                    else return pd.color === color_fltr
                                }).filter((pd) => {
                                    if (size_fltr === '') return pd
                                    else return pd.size === size_fltr
                                }).map((prd, key) => {
                                    return <div key={key} className="col-lg-3 col-md-4 mb-4"><ProductBox {...prd} /></div>
                                })}
                                {products.length === 0 && <div className="notfound">No Products Found</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile Sidebar */}
            {isMobile && showSidebar && (
                <div className="mobile-sidebar">
                    <div className="mobile-sidebar-content">
                        <button className="btn-close" onClick={() => setShowSidebar(false)}>×</button>
                        <div className="filter-sec">
                            <div className='price-range'>
                                <h4>Price Range</h4>
                                <MultiRangeSlider
                                    min={0}
                                    max={100000}
                                    onChange={({ min, max }) => {
                                        setTimeout(function () {
                                            SetPriceFltr({ min: min, max: max })
                                        }, 50)
                                    }}
                                />
                            </div>
                            <div className='color-filtr'>
                                <h4>Color Filter</h4>
                                <div className="color-list">
                                    {fitly_C ? fitly_C.map((c) => {
                                        return <label onClick={FilterColor}>{c.variant}</label>
                                    }) : <div className='Loading p-0 h-auto' />}
                                    <label className='bg-dark text-white' onClick={() => { SetColorFltr(''); $('.active-clrr').removeClass('active-clrr') }}>Reset</label>
                                </div>
                            </div>
                            <div className='color-filtr'>
                                <h4>Size Filter</h4>
                                <div className="color-list">
                                    {fitly_S ? fitly_S.map((s) => {
                                        return <label onClick={FilterSize}>{s.variant}</label>
                                    }) : <div className='Loading p-0 h-auto' />}
                                    <label className='bg-dark text-white' onClick={() => { SetSizeFltr(''); $('.active-szz').removeClass('active-szz') }}>Reset</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Category;
