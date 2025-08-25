'use client'

import Link from 'next/link'
import { CardWrapper } from '../forms/form-card-wrapper'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog'
import { PenBoxIcon, Trash2 } from 'lucide-react'

interface ProductSellerActionCardProps {
  product: Product
}

export function ProductSellerActionCard({
  product,
}: ProductSellerActionCardProps) {
  return (
    <CardWrapper className="w-full md:shadow-sm lg:w-[400px]">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={'/' + product.user.username} scroll={true}>
            <Avatar className="size-12 rounded-sm">
              <AvatarImage
                src={product.user.profile.image || '/profile.jpg'}
                alt="Profile"
                className="object-cover"
              />
              <AvatarFallback className="bg-secondary size-8 rounded-sm">
                IMG
              </AvatarFallback>
            </Avatar>
          </Link>
          <Link href={'/' + product.user.username} scroll={true}>
            <span className="flex flex-wrap gap-2">
              <p className="font-semibold hover:underline">
                {product.user.profile?.name}
              </p>
              <p className="hover:underline">@{product.user.username}</p>
            </span>
          </Link>
        </div>
        <div className="flex flex-col gap-2 lg:gap-4">
          {product.status !== 'sold' && (
            <>
              <Button>List Product</Button>
              <Link href={'/edit/product/' + product.id} scroll={true}>
                <Button type="button" className="w-full" variant="outline">
                  <div className="flex flex-row items-center gap-4">
                    <PenBoxIcon />
                    Edit Product
                  </div>
                </Button>
              </Link>
            </>
          )}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="w-full">Product Sold Out?</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Product Sold Out?</AlertDialogTitle>
                <AlertDialogDescription>
                  Product already out of stock/sold? Mark it assold so no one
                  can requet to purchase the product.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>Sold</AlertDialogAction>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                className="flex w-full flex-row items-center gap-4"
              >
                <Trash2 />
                DELETE PRODUCT
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Delete Product from Stooket?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure want to delete this product? It will permenantly
                  delete this product from our server and cannot be undone. All
                  your purchases record related to this product will gone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>DELETE</AlertDialogAction>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </CardWrapper>
  )
}
