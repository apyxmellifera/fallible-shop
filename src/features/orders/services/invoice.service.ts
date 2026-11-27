import jsPDF from 'jspdf'
import {
  CURRENCY_SYMBOL,
  formatDate,
  getPaymentMethodLabel,
} from '@/utils'
import type { Order } from '../types/order.types'

export const generateInvoice = (order: Order): void => {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  let yPos = 20
  const pageWidth = pdf.internal.pageSize.getWidth()
  const leftMargin = 20
  const rightMargin = 20

  // ===== HEADER =====
  pdf.setFont('Helvetica', 'bold')
  pdf.setFontSize(28)
  pdf.text('INVOICE', pageWidth / 2, yPos, { align: 'center' })
  yPos += 15

  pdf.setFont('Helvetica', 'normal')
  pdf.setFontSize(11)
  pdf.text(`Order #${order.id || 'N/A'}`, leftMargin, yPos)
  pdf.text(
    formatDate(order.createdAt),
    pageWidth - rightMargin,
    yPos,
    { align: 'right' }
  )
  yPos += 15

  // ===== DIVIDER =====
  pdf.setDrawColor(200)
  pdf.line(leftMargin, yPos, pageWidth - rightMargin, yPos)
  yPos += 10

  // ===== SHIPPING ADDRESS =====
  pdf.setFont('Helvetica', 'bold')
  pdf.setFontSize(11)
  pdf.text('SHIP TO', leftMargin, yPos)
  yPos += 7

  pdf.setFont('Helvetica', 'normal')
  pdf.setFontSize(10)
  pdf.text(order.shippingAddress?.fullName || 'N/A', leftMargin, yPos)
  yPos += 5
  pdf.text(order.shippingAddress?.addressLine1 || 'N/A', leftMargin, yPos)
  yPos += 5
  if (order.shippingAddress?.addressLine2) {
    pdf.text(order.shippingAddress.addressLine2, leftMargin, yPos)
    yPos += 5
  }
  pdf.text(
    `${order.shippingAddress?.city || 'N/A'}, ${order.shippingAddress?.state || 'N/A'} ${order.shippingAddress?.postalCode || 'N/A'}`,
    leftMargin,
    yPos
  )
  yPos += 5
  pdf.text(order.shippingAddress?.country || 'N/A', leftMargin, yPos)
  yPos += 5
  pdf.text(`Phone: ${order.shippingAddress?.phone || 'N/A'}`, leftMargin, yPos)
  yPos += 10

  // ===== PAYMENT & SHIPPING INFO =====
  pdf.setFont('Helvetica', 'bold')
  pdf.setFontSize(10)
  pdf.text('Payment Method:', leftMargin, yPos)
  pdf.setFont('Helvetica', 'normal')
  pdf.text(getPaymentMethodLabel(order.paymentMethod) || 'N/A', leftMargin + 50, yPos)
  yPos += 6

  pdf.setFont('Helvetica', 'bold')
  pdf.text('Shipping Method:', leftMargin, yPos)
  pdf.setFont('Helvetica', 'normal')
  pdf.text(`${order.shippingMethod?.name || 'N/A'} (${order.shippingMethod?.estimatedDays || 'N/A'})`, leftMargin + 50, yPos)
  yPos += 15

  // ===== ITEMS TABLE HEADER =====
  pdf.setFont('Helvetica', 'bold')
  pdf.setFontSize(10)
  pdf.setFillColor(240, 240, 240)

  const colWidths = {
    product: 90,
    price: 25,
    qty: 20,
    total: 30,
  }

  pdf.rect(leftMargin, yPos - 5, pageWidth - leftMargin - rightMargin, 8, 'F')
  pdf.text('Product', leftMargin + 3, yPos)
  pdf.text('Price', leftMargin + colWidths.product + 3, yPos)
  pdf.text('Qty', leftMargin + colWidths.product + colWidths.price + 3, yPos)
  pdf.text('Total', leftMargin + colWidths.product + colWidths.price + colWidths.qty + 3, yPos)
  yPos += 10

  // ===== ITEMS ROWS =====
  pdf.setFont('Helvetica', 'normal')
  pdf.setFontSize(9)

  if (order.items && Array.isArray(order.items)) {
    order.items.forEach((item) => {
      if (yPos > 250) {
        pdf.addPage()
        yPos = 20
      }

      const itemName = String(item.name || 'N/A')
      const itemPrice = Number(item.price || 0)
      const itemQty = Number(item.quantity || 0)
      const itemTotal = itemPrice * itemQty

      pdf.text(itemName, leftMargin + 3, yPos)
      pdf.text(`${CURRENCY_SYMBOL}${itemPrice.toFixed(2)}`, leftMargin + colWidths.product + 3, yPos)
      pdf.text(String(itemQty), leftMargin + colWidths.product + colWidths.price + 3, yPos)
      pdf.text(
        `${CURRENCY_SYMBOL}${itemTotal.toFixed(2)}`,
        leftMargin + colWidths.product + colWidths.price + colWidths.qty + 3,
        yPos
      )

      yPos += 6
    })
  }

  yPos += 5

  // ===== DIVIDER =====
  pdf.setDrawColor(200)
  pdf.line(leftMargin, yPos, pageWidth - rightMargin, yPos)
  yPos += 10

  // ===== SUMMARY =====
  const summaryStartX = leftMargin + 120

  pdf.setFont('Helvetica', 'normal')
  pdf.setFontSize(10)

  const subtotal = Number(order.subtotal || 0)
  const shipping = Number(order.shipping || 0)
  const tax = Number(order.tax || 0)
  const total = Number(order.total || 0)

  pdf.text('Subtotal:', summaryStartX, yPos)
  pdf.text(`${CURRENCY_SYMBOL}${subtotal.toFixed(2)}`, pageWidth - rightMargin - 5, yPos, { align: 'right' })
  yPos += 6

  pdf.text('Shipping:', summaryStartX, yPos)
  pdf.text(
    shipping === 0 ? 'FREE' : `${CURRENCY_SYMBOL}${shipping.toFixed(2)}`,
    pageWidth - rightMargin - 5,
    yPos,
    { align: 'right' }
  )
  yPos += 6

  pdf.text('Tax:', summaryStartX, yPos)
  pdf.text(`${CURRENCY_SYMBOL}${tax.toFixed(2)}`, pageWidth - rightMargin - 5, yPos, { align: 'right' })
  yPos += 8

  // ===== TOTAL =====
  pdf.setFont('Helvetica', 'bold')
  pdf.setFontSize(12)
  pdf.setFillColor(240, 240, 240)
  pdf.rect(summaryStartX - 5, yPos - 5, pageWidth - summaryStartX - rightMargin + 5, 8, 'F')
  pdf.text('TOTAL:', summaryStartX, yPos)
  pdf.text(`${CURRENCY_SYMBOL}${total.toFixed(2)}`, pageWidth - rightMargin - 5, yPos, { align: 'right' })

  yPos += 20

  // ===== FOOTER =====
  pdf.setFont('Helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.setTextColor(100)
  pdf.text('Thank you for your order!', pageWidth / 2, yPos, { align: 'center' })
  yPos += 5
  pdf.text('For support, contact us at support@fallibleshop.com', pageWidth / 2, yPos, { align: 'center' })

  pdf.save(`Invoice-${order.id}.pdf`)
}
