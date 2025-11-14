import React, { useEffect, useState } from 'react';
import { useProductContext } from '../context/productcontext';
import ProductBox from '../components/ProductBox';
import MultiRangeSlider from "../components/MultiRangeSlider";
import $ from 'jquery';
import axios from 'axios';

const Shop = () => {
    const { products, getCatg, getParCatg } = useProductContext();
    const [price_fltr, SetPriceFltr] = useState({
        min: 0,
        max: 100000,
    });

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


    const [cat_fltr, SetCatFltr] = useState([]);
    const [color_fltr, SetColorFltr] = useState('');
    const [size_fltr, SetSizeFltr] = useState('');
    const [isMobile, setIsMobile] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);

    // Detect if the device is mobile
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

    if (Object.keys(products).length === 0 || getCatg === null || getParCatg === null) {
        return <div className='Loading'></div>;
    }

    return (
        <>
            <section className="productsec product-page-sec all-section">
                <div className="container">
                    <div className="row">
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
                                    <div className="frequently-list wow fadeInLeft" style={{ visibility: 'visible', animationName: 'fadeInLeft' }}>
                                        <div className="panel-groupnew" id="accordion" role="tablist" aria-multiselectable="true">
                                            <div className="panel panel-default">
                                                <div className="panel-heading" role="tab" id="headingOne">
                                                    <h4 className="panel-title catogeriesbox">
                                                        <a role="button" className="hide-btn" aria-expanded="false"> Categories </a>
                                                    </h4>
                                                </div>
                                                <div className="collapse show" id="headingone">
                                                    <div className="panel-body categories-panelbody">
                                                        <ul>
                                                            {
                                                                getParCatg.map((p_cat) => {
                                                                    return <>
                                                                        <li><h5>{p_cat.name}</h5></li>
                                                                        {
                                                                            getCatg.filter((d) => { return d.parent_id === p_cat.id }).toReversed().map((item) => {
                                                                                return <li>
                                                                                    <label><input type="checkbox" name="catogery" value={item.id} className="categories-checkbox" />
                                                                                        {item.name} </label>
                                                                                </li>
                                                                            })
                                                                        }
                                                                    </>
                                                                })
                                                            }
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* Products Section */}
                        <div className={isMobile ? "col-12" : "col-lg-9"}>
                            <div className="row">
                                {
                                    products.filter((pd) => {
                                        return pd.price >= price_fltr.min && pd.price <= price_fltr.max;
                                    }).filter((pd) => {
                                        return cat_fltr.length !== 0 ? cat_fltr.includes(pd.sub_category.toString()) : pd;
                                    }).filter((pd) => {
                                        return color_fltr !== '' ? pd.variations.toLowerCase().includes(color_fltr.toLowerCase()) : pd;
                                    }).filter((pd) => {
                                        return size_fltr !== '' ? pd.variations.includes(size_fltr) : pd;
                                    }).map((prd, key) => {
                                        return (
                                            <div className="col-lg-3 col-md-4 mb-4" key={key}>
                                                <ProductBox {...prd} />
                                            </div>
                                        );
                                    })
                                }
                                {products.length === 0 && <div className='notfound'>No Products Found</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sidebar for Mobile */}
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
                            <div className="frequently-list wow fadeInLeft" style={{ visibility: 'visible', animationName: 'fadeInLeft' }}>
                                <div className="panel-groupnew" id="accordion" role="tablist" aria-multiselectable="true">
                                    <div className="panel panel-default">
                                        <div className="panel-heading" role="tab" id="headingOne">
                                            <h4 className="panel-title catogeriesbox">
                                                <a role="button" className="hide-btn" aria-expanded="false"> Categories </a>
                                            </h4>
                                        </div>
                                        <div className="collapse show" id="headingone">
                                            <div className="panel-body categories-panelbody">
                                                <ul>
                                                    {
                                                        getParCatg.map((p_cat) => {
                                                            return <>
                                                                <li><h5>{p_cat.name}</h5></li>
                                                                {
                                                                    getCatg.filter((d) => { return d.parent_id === p_cat.id }).toReversed().map((item) => {
                                                                        return <li>
                                                                            <label><input type="checkbox" name="catogery" value={item.id} className="categories-checkbox" />
                                                                                {item.name} </label>
                                                                        </li>
                                                                    })
                                                                }
                                                            </>
                                                        })
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Shop;
