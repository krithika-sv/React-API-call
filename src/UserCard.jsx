import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function UserCard({ data }) {
    // console.log("inside", props)
    return (
        <>

            <Card style={{ width: '100%', boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}>
                <div className='d-flex align-items-center justify-content-center'>
                    <Card.Img variant="top" className='img-fluid' style={{ height: "150px", width: "150px" }} src="https://www.shutterstock.com/image-vector/comments-icon-on-white-background-260nw-247489372.jpg" />

                </div>
                <Card.Body style={{ height: "230px", overflowY: "auto" }}>
                    <div className='d-flex justify-content-between align-items-center text-center'>

                        <Card.Text>ID: {data.id}</Card.Text>
                        <Card.Text>POST ID: {data.postId}</Card.Text>
                    </div>
                    <Card.Title>{data.name}</Card.Title>
                    <Card.Text>{data.email}</Card.Text>
                    <Card.Text >
                        {data.body}
                    </Card.Text>
                </Card.Body>
            </Card>

        </>
    )
}

export default UserCard 