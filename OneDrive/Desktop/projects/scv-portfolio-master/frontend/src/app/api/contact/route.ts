import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()
    
    // Log submission to server console
    console.log('--- New Contact Submission ---')
    console.log(`Name: ${name}`)
    console.log(`Email: ${email}`)
    console.log(`Message: ${message}`)
    console.log('------------------------------')

    return NextResponse.json({ 
      success: true, 
      message: 'Message received successfully on portfolio server!' 
    })
  } catch (error) {
    console.error('Contact API Route Error:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Something went wrong processing your message.' 
    }, { status: 500 })
  }
}
