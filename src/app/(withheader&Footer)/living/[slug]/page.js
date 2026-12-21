import Breadcrumb from '../../../common/Breadcrumb'
import ProductCart from '../../../common/ProductCart'
// import { categoryApi, productApi } from '../../../api-service/homeservice'
import {
    livingCategoryApi, productApi
} from "../../../api-service/homeservice";

export default async function LivingCategoryPage({ params }) {
    let { slug } = await params

    console.log("hloo slug", slug)


    let categoryData = await livingCategoryApi()

    let category = categoryData.find((cat) =>
        cat.categoryName?.trim().toLowerCase()
            .replace(/\s+/g, '-') === slug)
    // 
    console.log("URL SLUG:", slug);

    console.log("matched category data", categoryData)

    let products = []
    let imagePath = ''

    if (category) {
        let res = await productApi(category._id)
        products = res.productid || []
        imagePath = res.staticPath || ''
        // console.log(" product api response", res)
        // console.log

        // console.log("matched category", category)
    }
    // console.log("imagese", imagePath)

    return (
        <>
            <Breadcrumb pageName={slug.replace(/-/g, ' ').toUpperCase()} />
            <div className='max-w-[1270px] mx-auto my-10'>
                {products.length === 0 ? (
                    <p className='text-center text-gray-500'>No products found.</p>
                ) : (
                    <div className='grid grid-cols-4 gap-5'>
                        {products.map((data, index) => (
                            <ProductCart key={index} data={data} imagePath={imagePath} />
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}
