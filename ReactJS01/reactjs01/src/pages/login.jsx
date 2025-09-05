import React, { useContext } from "react";
import {
  Button,
  Col,
  Divider,
  Form,
  Input,
  notification,
  Row
} from "antd";
import { loginApi } from "../util/api";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { AuthContext } from "../components/context/auth.context";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);

  const onFinish = async (values) => {
    try {
      const { email, password } = values;
      const res = await loginApi(email, password);

      console.log("API response:", res); // Kiểm tra dữ liệu trả về

      if (res && res.EC === 0) {
        const { access_token, user } = res;

        // Hiển thị thông báo thành công
        notification.success({
          message: "Đăng nhập thành công",
          description: `Chào mừng, ${user.name}`
        });

        // Lưu token vào localStorage
        localStorage.setItem("access_token", access_token);

        // Cập nhật AuthContext
        setAuth({
          isAuthenticated: true,
          user: {
            email: user.email,
            name: user.name
          }
        });
        // Điều hướng về trang chủ
        navigate("/");
      } else {
        // Hiển thị lỗi từ server nếu có
        notification.error({
          message: "Đăng nhập thất bại",
          description: res?.message ?? "Sai email hoặc mật khẩu"
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      notification.error({
        message: "Lỗi đăng nhập",
        description: error?.response?.data?.message || "Đã xảy ra lỗi không xác định"
      });
    }
  };

  return (
    <Row justify={"center"} style={{ marginTop: "30px" }}>
      <Col xs={24} md={16} lg={8}>
        <fieldset
          style={{
            padding: "15px",
            margin: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        >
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
                  message: "Vui lòng nhập email!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Mật khẩu"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập mật khẩu!",
                },
              ]}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Đăng nhập
              </Button>
            </Form.Item>
          </Form>

          <Divider />

          <div style={{ textAlign: "center" }}>
            <Link to={"/"}>
              <ArrowLeftOutlined /> Quay lại trang chủ
            </Link>
            <div>
              Chưa có tài khoản? <Link to={"/register"}>Đăng ký tại đây</Link>
            </div>
          </div>
        </fieldset>
      </Col>
    </Row>
  );
};

export default LoginPage;
