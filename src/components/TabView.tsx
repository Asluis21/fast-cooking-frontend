import React, { useState } from "react";
import { TabItem, type TabItemProps } from "./TabItem";
import tabViewStyle from './TabView.module.css';

interface TabViewProps {
    children: React.ReactNode;
}

export function TabView({children}: TabViewProps){
    
    const tabItems = React.Children.toArray(children);

    const validItems = tabItems.filter(item => 
        React.isValidElement(item) && 
        item.type === TabItem
    ) as React.ReactElement<TabItemProps>[]

    const [active, setActive] = useState(0);

    return (
        <>
            <ul className="nav nav-tabs" role="tablist">
                {validItems.map((item, index) => {

                    return (
                        <li className="nav-item" role="presentation" key={item.props.idTab}>
                            <button 
                                className={index === active ? `${tabViewStyle.linkCustome} nav-link active` : `${tabViewStyle.linkCustome} nav-link`}
                                id={`${item.props.idTab}-tab`} 
                                type="button" 
                                role="tab"
                                aria-controls={`${item.props.idTab}-pane`}
                                aria-selected={index === active}
                                onClick={() => setActive(index)}
                            >{item.props.title}</button>
                        </li>
                    )
                })}

            </ul>

            <div className="tab-content">
                {validItems.map((item, index) => {
                    return (
                        <div key={item.props.idTab}
                            className={index === active ? 'tab-pane show active p-4' : 'tab-pane p-4'}
                            id={`${item.props.idTab}-pane`}
                            aria-labelledby={`${item.props.idTab}-tab`}
                            role="tabpanel"
                            tabIndex={0}
                        >
                            {item.props.children}
                        </div>
                    )
                })}

            </div>
        </>
    )
}

