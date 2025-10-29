'use client'

import MainLayout from "@components/layout/MainLayout";
import React from "react";
import ProductList from '../../../../components/ProductList';
import '../../../../src/app/globals.css'



export default function men () {
    return (
     <MainLayout> 
     <ProductList
     category="men"
     order=">="
     limit={5000}
     group='Brand'
     type=''
     categories={[]}
     /></MainLayout>
    )
}