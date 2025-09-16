import { IgrButton, IgrInput, IgrRipple } from 'igniteui-react';
import { IgrColumn, IgrGrid } from 'igniteui-react-grids';
import { useState } from 'react';
import { useGetEmployees } from '../../hooks/northwind-hooks';
import 'igniteui-react-grids/grids/combined.js';
import styles from './datasources.module.css';
import createClassTransformer from '../../style-utils';
import '/src/app/base-view-styles.css';

export default function Datasources() {
  const classes = createClassTransformer(styles);
  const [value, setValue] = useState<string | undefined>();
  const [value1, setValue1] = useState<string | undefined>();
  const [value2, setValue2] = useState<string | undefined>();
  const { northwindEmployees } = useGetEmployees();

  return (
    <>
      <div className={classes("row-layout datasources-container")}>
        <div className={classes("column-layout group")}>
          <h2 className={classes("content")}>
            <span>Available Files Data Sources</span>
          </h2>
          <p className={classes("typography__body-1 content")}>
            <span>This grid shows the list of available data sources which you can use to create your next BI powered dashboard by Reveal BI</span>
          </p>
          <div className={classes("row-layout group")}>
            <IgrGrid data={northwindEmployees} primaryKey="employeeID" allowFiltering={true} filterMode="excelStyleFilter" className={classes("ig-typography ig-scrollbar grid")}>
              <IgrColumn field="employeeID" dataType="number" header="employeeID" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="lastName" dataType="string" header="lastName" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="firstName" dataType="string" header="firstName" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="title" dataType="string" header="title" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="titleOfCourtesy" dataType="string" header="titleOfCourtesy" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="birthDate" dataType="date" header="birthDate" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="hireDate" dataType="date" header="hireDate" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.street" dataType="string" header="address street" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.city" dataType="string" header="address city" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.region" dataType="string" header="address region" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.postalCode" dataType="string" header="address postalCode" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.country" dataType="string" header="address country" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="address.phone" dataType="string" header="address phone" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="managerID" dataType="number" header="managerID" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="notes" dataType="string" header="notes" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="avatarUrl" dataType="string" header="avatarUrl" sortable={true} selectable={false}></IgrColumn>
            </IgrGrid>
            <div className={classes("column-layout group_1")}>
              <h2 className={classes("content")}>
                <span>Add New File Data Source</span>
              </h2>
              <p className={classes("typography__body-1 content")}>
                <span>This form will used to save the information about a local file which you want to use as a datasource for your next BI powered dashboard by Reveal BI</span>
              </p>
              <IgrInput value={value ?? ""} label="Datasource ID" outlined={true} onChange={(e) => setValue(e.detail)} className={classes("input")}></IgrInput>
              <IgrInput value={value1 ?? ""} label="Datasource Title" outlined={true} onChange={(e) => setValue1(e.detail)} className={classes("input")}></IgrInput>
              <label className={classes("input")}>
                <span>File Upload</span>
                <input
                  type="file"
                  onChange={(e) => setValue2((e.target as HTMLInputElement).files?.[0]?.name)}
                  style={{ display: "block", marginTop: "8px" }}
                />
              </label>
              <IgrButton type="button" className={classes("button")}>
                <span className={classes("material-icons")}>
                  <span>upload_file</span>
                </span>
                <span>Save</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
