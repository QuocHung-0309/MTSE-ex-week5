import { notification, Table } from "antd";
import { useEffect, useState } from "react";
import { getUserApi } from "../util/api";

const UserPage = () => {
  const [dataSource, setDataSource] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUserApi();
        console.log("User API response:", res); // DEBUG

        if (res && Array.isArray(res)) {
          setDataSource(res);
        } else {
          notification.error({
            message: "Unauthorized",
            description: res?.message || "Không thể lấy dữ liệu người dùng"
          });
        }
      } catch (error) {
        notification.error({
          message: "Error",
          description: error.message || "Có lỗi xảy ra khi gọi API"
        });
      }
    };

    fetchUser();
  }, []);

  const columns = [
    {
      title: "ID",
      dataIndex: "_id", // sửa lại
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Role",
      dataIndex: "role",
    },
  ];

  return (
    <div style={{ padding: 30 }}>
      <Table
        bordered
        dataSource={dataSource}
        columns={columns}
        rowKey={"_id"} // sửa lại
      />
    </div>
  );
};

export default UserPage;
