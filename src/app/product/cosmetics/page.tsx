'use client'

import MainLayout from "@components/layout/MainLayout";
import React from "react";
import ProductList from '@components/ProductList';
import '../../../../src/app/globals.css'


export default function cosmetics () {
    return (
        <MainLayout>
            <ProductList
                category="cosmetics"
                order=">="
                limit={5000}
                group='Brand'
                type=''
                categories={[]}
            />
        </MainLayout>
    )
}