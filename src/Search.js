import React from 'react'

class Search extends React.Component {
    state = {title:""}

    onSearchChanged = event =>{
        const _title = event.target.value
        console.log(_title)

        this.setState({_title:_title})

    }

    onSubmit = event =>{
        event.preventDefault()
        this.props.onSearch(this.state.title)
    }
    render() {
        return (
            <div class="middle">
                <div class="search">
                    <form onSubmit={this.onSubmit}></form>
                    <input type="text" value={this.state.title} onChange={this.onSearchChanged} placeholder="Search" />
                </div>
                <div class="search-logo">
                    {/* <img src="https://i.pinimg.com/736x/fa/0e/7b/fa0e7b992eff03c576727e95c746005c.jpg" alt="2" /> */}
                    <input type="submit" value="Search" />
                </div>
            </div>
        )
    }
}
export default Search;