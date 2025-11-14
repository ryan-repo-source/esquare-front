import React, { useEffect, useState } from 'react'
import axios from 'axios';
const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });

const Seller_Info = () => {
    const [cms, setCms] = useState(null);
    useEffect(() => {
        getCms();
    }, [])

    const getCms = async () => {
        await axios.get('https://beta.e-square.co.uk:3002/get-cms/seller_info').then(function (res) {
            setCms(res.data);
        })
    }
    if (cms === null) {
        return <div className='Loading'></div>
    }
    return (
        <section className='content-only-sec'>
            <div className='container'>
                <h2>{cms.seller_info_1.title}</h2>
                { renderHTML(cms.seller_info_1.description) }
            </div>
        </section>
    )
}

export default Seller_Info