import React, { useEffect, useState } from 'react';
import Account_Sidebar from '../components/Account_Sidebar';
import axios from 'axios';
import secureLocalStorage from 'react-secure-storage';
import ProductBox from '../components/ProductBox';
import { Link } from 'react-router-dom';
import Chart from 'react-apexcharts'
import ConfirmationBox from '../components/ConfirmationBox';

const My_Store = () => {
    if (secureLocalStorage.getItem('login_data') == null) {
        window.location.replace('/login');
    }
    const user_id = JSON.parse(secureLocalStorage.getItem('login_data')).id;

    const [confirmationVisible, setConfirmationVisible] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState(null);
    const [confirmationMessage, setConfirmationMessage] = useState('');

    const showConfirmation = (id) => {
        setSelectedProductId(id);
        setConfirmationVisible(true);
    };

    const handleConfirmDelete = async () => {
        try {
            await axios.delete(`https://beta.e-square.co.uk:3002/delete-product/${selectedProductId}`, {
                headers: {
                    'Auth': secureLocalStorage.getItem('accessToken')
                },
                data: {
                    user_id: user_id
                }
            });
            GetProducts()
            setConfirmationMessage('Product deleted successfully!');
            setTimeout(() => setConfirmationMessage(''), 3000);
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Failed to delete the product. Please try again.');
        } finally {
            setConfirmationVisible(false);
            setSelectedProductId(null);
        }
    };

    const handleCancelDelete = () => {
        setConfirmationVisible(false);
        setSelectedProductId(null);
    };

    const [products, setProducts] = useState(null);
    const [stats, setStats] = useState(null);
    const [searchQ, SetSearchQ] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(12);



    const GetProducts = async () => {
        await axios.post(`https://beta.e-square.co.uk:3002/get-supplier-products`, { user_id: user_id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } })
            .then((res) => {
                setProducts(res.data);
            });
    };

    const [dataSold, setDataSold] = useState(null);
    const [orderCnts, setOrderCnt] = useState(null);
    const [orderRvn, setOrderRvn] = useState(null);


    const GetStats = async () => {
        await axios.get(`https://beta.e-square.co.uk:3002/vendor-stats/${user_id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } })
            .then((res) => {
                setStats(res.data.data);
            });
        await axios.get(`https://beta.e-square.co.uk:3002/get-products-sold/${user_id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } })
            .then((res) => {
                let dataByYear = {};
                res.data.forEach(({ month, total_products_sold }) => {
                    const date = new Date(month);
                    const year = date.getFullYear();
                    const monthIndex = date.getMonth();

                    if (!dataByYear[year]) {
                        dataByYear[year] = Array(12).fill(0);
                    }

                    dataByYear[year][monthIndex] = total_products_sold;
                });
                setDataSold(dataByYear);

                // Order Count
                let orderCnt = {};
                res.data.forEach(({ month, total_orders }) => {
                    const date = new Date(month);
                    const year = date.getFullYear();
                    const monthIndex = date.getMonth();

                    if (!orderCnt[year]) {
                        orderCnt[year] = Array(12).fill(0);
                    }

                    orderCnt[year][monthIndex] = total_orders;
                });
                setOrderCnt(orderCnt);


                let orderRev = {};
                res.data.forEach(({ month, total_revenue }) => {
                    const date = new Date(month);
                    const year = date.getFullYear();
                    const monthIndex = date.getMonth();

                    if (!orderRev[year]) {
                        orderRev[year] = Array(12).fill(0);
                    }

                    orderRev[year][monthIndex] = total_revenue;
                });
                setOrderRvn(orderRev);
            });
    };
    const [chart, setChart] = useState({});
    const [chart2, setChart2] = useState({});
    const [chart3, setChart3] = useState({});

    useEffect(() => {
        if (dataSold) {
            setChart({
                options: {
                    chart: {
                        id: "area",
                    },
                    xaxis: {
                        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    },
                    colors: ['#5a6aef'],
                },
                series: [
                    {
                        name: "Products Sold",
                        data: dataSold[selectedYear],
                    },
                ],
            });
        }
        if (orderCnts) {
            setChart2({
                options: {
                    chart: {
                        id: "area",
                    },
                    xaxis: {
                        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    },
                    colors: ['#56b43e'],
                },
                series: [
                    {
                        name: "Orders",
                        data: orderCnts[selectedYear],
                    },
                ],
            });
        }
        if (orderRvn) {
            setChart3({
                options: {
                    chart: {
                        id: "area",
                    },
                    xaxis: {
                        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    },
                    colors: ['#f84e4e'],
                },
                series: [
                    {
                        name: "Revenue",
                        data: orderRvn[selectedYear],
                    },
                ],
            });
        }
    }, [dataSold, orderCnts, orderRvn])

    const [selectedYear, setYear] = useState(new Date().getFullYear());


    const handleYearChange = (e) => {
        const selectedYear = e.target.value;
        setYear(selectedYear);

        setChart((prevChart) => ({
            ...prevChart,
            series: [
                {
                    ...prevChart.series[0],
                    data: dataSold[selectedYear],
                },
            ],
        }));
        setChart2((prevChart) => ({
            ...prevChart,
            series: [
                {
                    ...prevChart.series[0],
                    data: orderCnts[selectedYear],
                },
            ],
        }));
        setChart3((prevChart) => ({
            ...prevChart,
            series: [
                {
                    ...prevChart.series[0],
                    data: orderRvn[selectedYear],
                },
            ],
        }));
    };

    useEffect(() => {
        GetProducts();
        GetStats();
    }, []);

    if (products === null || stats === null) {
        return <div className='Loading'></div>;
    }

    // Filter products based on the search query
    const filteredProducts = products.filter((item) => {
        if (searchQ === '') {
            return item;
        } else {
            return item.title.toLowerCase().includes(searchQ.toLowerCase());
        }
    });

    // Get current products based on the page and search results
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <section className="user-area">
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-md-2 p-0"><Account_Sidebar /></div>
                    <div className="col-md-10 p-0">
                        <div className="body-wrapper">
                            <div className="userInfo">
                                <div className='switch-box-head d-flex justify-content-between align-items-center mb-4'>
                                    <h3 className='mb-0'>My Store</h3>
                                    {dataSold && <select style={{ width: '300px' }} onChange={handleYearChange}>
                                        <option hidden>{selectedYear}</option>
                                        {Object.keys(dataSold).map((yr) => {
                                            return <option value={yr}>{yr}</option>
                                        })}
                                    </select>}
                                </div>
                                <div className='row'>
                                    {/* Stats Section */}
                                    <div className='col-md-6'>
                                        <div className='box-dahsbrd mb-4' style={{ backgroundColor: '#d3d8ff' }}>
                                            <i className="fa-solid fa-chart-line-up"></i>
                                            <div>
                                                <h4>{stats.products_sold_count || 0}</h4>
                                                <span>Products Sold</span>
                                            </div>
                                        </div>
                                        {chart?.series && <Chart options={chart.options} series={chart.series} colors={chart.colors} type="area" height={250} />}
                                    </div>
                                    <div className='col-md-6'>
                                        <div className='box-dahsbrd mb-4' style={{ backgroundColor: '#dcffd3' }}>
                                            <i className="fa-solid fa-cubes"></i>
                                            <div>
                                                <h4>{stats.total_order_count || 0}</h4>
                                                <span>Orders</span>
                                            </div>
                                        </div>
                                        {chart2?.series && <Chart options={chart2.options} series={chart2.series} colors={chart2.colors} type="area" height={250} />}
                                    </div>
                                    {/* <div className='col-md-12'>
                                        <div className='box-dahsbrd' style={{ backgroundColor: '#fffcd3' }}>
                                            <i className="fa-solid fa-user"></i>
                                            <div>
                                                <h4>{stats.customers_count || 0}</h4>
                                                <span>Customers</span>
                                            </div>
                                        </div>
                                    </div> */}
                                    <div className='col-md-12'>
                                        <div className='box-dahsbrd mb-4' style={{ backgroundColor: '#ffd3d3' }}>
                                            <i className="fa-sharp fa-solid fa-dollar-sign"></i>
                                            <div>
                                                <h4>${stats.total_revenue?.toFixed(2) || 0}</h4>
                                                <span>Revenue</span>
                                            </div>
                                        </div>
                                        {chart3?.series && <Chart options={chart3.options} series={chart3.series} colors={chart3.colors} type="area" height={350} />}
                                    </div>
                                </div>
                                <div className='switch-box-head mt-5'>
                                    <h3>My Products</h3>
                                    <div className='serach-boxxs'>
                                        <input type='text' placeholder='Search Products' onChange={(e) => SetSearchQ(e.target.value)} />
                                    </div>
                                </div>
                                <div className='row'>
                                    {
                                        currentProducts.length === 0 ? <div className='notfound'>No Products Found</div>
                                            : currentProducts.map((item) => (
                                                <div key={item.id} className='col-lg-2 col-md-3 mb-4 position-relative'>
                                                    <ProductBox {...item} />
                                                    <div className='action-btnss'>
                                                        <Link to={`/edit-products/${item.id}`}>Edit</Link>
                                                        <button onClick={() => showConfirmation(item.id)}>Delete</button>
                                                    </div>
                                                </div>
                                            ))
                                    }
                                </div>
                                {confirmationMessage && <div className="msg-box green">{confirmationMessage}</div>}
                                {confirmationVisible && (
                                    <ConfirmationBox
                                        message="Are you sure you want to delete this product?"
                                        onConfirm={handleConfirmDelete}
                                        onCancel={handleCancelDelete}
                                    />
                                )}
                                <nav>
                                    <ul className='pagination'>
                                        {Array.from({ length: Math.ceil(filteredProducts.length / productsPerPage) }, (_, index) => (
                                            <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                                <button onClick={() => paginate(index + 1)} className='page-link'>
                                                    {index + 1}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default My_Store;
