import Loading from "../Loading";

function withLoading(WrappedComponent){
    const ResultComponent = (props) => {
        const {isLoading, ...rest} =props;
        if(isLoading){
            return <Loading/>;
        }
        return (
            <WrappedComponent
                isLoading={isLoading}
                {...rest}
            />
        )
    };
    ResultComponent.displayName= `withLoading(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
    return ResultComponent;
}
export default withLoading;