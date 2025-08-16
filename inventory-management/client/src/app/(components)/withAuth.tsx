// src/app/components/withAuth.tsx
import { useSelector } from 'react-redux';
import { RootState } from '@/app/redux';

const withAuth = (WrappedComponent: React.ComponentType<any>) => {
    return (props: React.ComponentProps<typeof WrappedComponent>) => {
        // Always allow access
        return <WrappedComponent {...props} />;
    };
};

export default withAuth;