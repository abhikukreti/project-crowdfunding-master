// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract CrowdFunding {
    struct Campaign {
        address owner;
        string title;
        string description;
        uint256 target;
        uint256 deadline;
        uint256 amountCollected;
        string image;
    }

    Campaign[] public campaigns;

    function createCampaign(
        address _owner,
        string memory _title,
        string memory _description,
        uint256 _target,
        uint256 _deadline,
        string memory _image
    ) public {
        campaigns.push(
            Campaign(
                _owner,
                _title,
                _description,
                _target,
                _deadline,
                0,
                _image
            )
        );
    }

    function getCampaigns() public view returns (Campaign[] memory) {
        return campaigns;
    }
}