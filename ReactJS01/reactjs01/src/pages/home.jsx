import { CrownOutlined } from 'antd-design/icons';
import { Result } from 'antd';

const HomePage = () => {
  return (
    <div style={{ padding: 20 }}>
      <Result
        icon={<CrownOutlined />}
        title="JSON Web Token (React/Node.JS) - iostan.vn"
      />
    </div>
  );
}

export default HomePage;