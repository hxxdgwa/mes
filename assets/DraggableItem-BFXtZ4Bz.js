import{C as l}from"./index-DuS0sjU8.js";const o={colFormItem(t,e,r,i){const{activeItem:n}=this.$listeners;return this.activeId,e.formId,this.formConf.unFocusedComponentBorder,l({setup(){return()=>`
            <el-col span={element.span} class={className}
              nativeOnClick={event => { activeItem(element); event.stopPropagation() }}>
              <el-form-item label-width={element.labelWidth ? \`${e.labelWidth}px\` : null}
                label={element.label} required={element.required}>
                <render key={element.renderKey} conf={element} onInput={ event => {
                  this.$set(element, 'defaultValue', event)
                }} />
              </el-form-item>
              {components.itemBtns.apply(this, arguments)}
            </el-col>`}})},rowFormItem(t,e,r,i){const{activeItem:n}=this.$listeners;return this.activeId,e.formId,c.apply(this,arguments),e.type,l({setup(){return()=>`
            <el-col span={element.span}>
            <el-row gutter={element.gutter} class={className}
              nativeOnClick={event => { activeItem(element); event.stopPropagation() }}>
              <span class="component-name">{element.componentName}</span>
              <draggable list={element.children} animation={340} group="componentsGroup" class="drag-wrapper">
                {child}
              </draggable>
              {components.itemBtns.apply(this, arguments)}
            </el-row>
          </el-col>`}})}};function c(t,e,r,i){return Array.isArray(e.children)?e.children.map((n,m)=>{const a=o[n.layout];return a?a.call(this,t,n,m,e.children):s()}):null}function s(){throw new Error(`没有与${this.element.layout}匹配的layout`)}const d={components:{},props:["element","index","drawingList","activeId","formConf"],render(t){const e=o[this.element.layout];return e?e.call(this,t,this.element,this.index,this.drawingList):s()}};export{d as default};
