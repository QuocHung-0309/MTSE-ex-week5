import React, { useContext } from "react";
import { Button, Col, Divider, Form, Input, notification, Row } from "antd";
import { loginApi } from "../../util/api";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { AuthContext } from "../../context/authContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);

  const onFinish = async (values) => {
    const { email, password } = values;
    const res = await loginApi(email, password);

    if (res && res.ec === 0) {
      const { access_token, refresh_token, res: resData } = res;

      notification.success({
        message: "LOGIN USER",
        description: "Success"
      });

      setAuth({
        isAuthenticated: true,
        user: {
          email: resData?.user?.email ?? "",
          name: resData?.user?.name ?? ""
        }
      });

      navigate("/");
    } else {
      notification.error({
        message: "LOGIN USER",
        description: res?.message ?? "Error"
      });
    }
  };

  return (
    <Row justify={"center"} style={{ marginTop: "30px" }}>
      <Col xs={24} md={16} lg={8}>
        <fieldset style={{
          padding: "15px",
          margin: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px"
        }}>
          <legend><b>Đăng Nhập</b></legend>
          <Form
            name="basic"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Please input your email!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Please input your password!",
                },
              ]}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Login
              </Button>
            </Form.Item>
          </Form>

          <Divider />

          <div style={{ textAlign: "center" }}>
            <Link to={"/"}><ArrowLeftOutlined /> Quay lại trang chủ</Link>
            <div>
              Chưa có tài khoản? <Link to={"/register"}>đăng ký tài khoản</Link>
            </div>
          </div>
        </fieldset>
      </Col>
    </Row>
  );
};

export default LoginPage;
